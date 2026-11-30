'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { projects } from '@/data/projects';
import { graduation } from '@/data/rows';
import { buildLanes } from '@/lib/lanes';
import { monthIndex, nowEdge, timeWindow } from '@/lib/time';
import type { Selection, Span } from '@/types';

const drawDuration = 1500;
const glideDuration = 120;
const zoomFactor = 1.6;
// How much one pixel of ctrl/cmd + wheel zooms. A pinch sends many small deltas, a mouse wheel a few big ones.
const wheelZoomRate = 0.01;
const maxPixelsPerMonth = 140;
// Narrow screens open zoomed in to at least this, so segment labels are readable, and scroll sideways.
const readablePixelsPerMonth = 16;

export const gradEdge = monthIndex(graduation.month);

function visibleSpans(now: number): Span[] {
  return buildLanes(projects, now)
    .flatMap((lane) => lane.spans)
    .sort((a, b) => a.start - b.start);
}

// What the draw-in lands on: the project named in the URL hash, or else the most recent one.
function landingSpan(now: number): Span | undefined {
  const spans = visibleSpans(now);
  const fromHash = spans.find((s) => `#${s.project.id}` === window.location.hash);
  return fromHash ?? spans.at(-1);
}

function setHash(id: string | null) {
  const url = id ? `#${id}` : window.location.pathname + window.location.search;
  window.history.replaceState(null, '', url);
}

// `buildNow` is "now" as of the static build, so the server and the first client render agree.
// The real "now" is read once the draw-in starts.
export function useWaveform(buildNow: number) {
  const [now, setNow] = useState(buildNow);
  const lanes = useMemo(() => buildLanes(projects, now), [now]);
  const spans = useMemo(() => visibleSpans(now), [now]);
  const range = useMemo(() => timeWindow(projects, now), [now]);

  const [width, setWidth] = useState(0);
  // 'auto' fits the window unless that would be too cramped to read; 'fit' always fits.
  const [zoom, setZoom] = useState<number | 'fit' | 'auto'>('auto');
  const [cursor, setCursor] = useState(range.start);
  const [selection, setSelection] = useState<Selection>(null);
  const [simTime, setSimTime] = useState(range.start);
  const [drawing, setDrawing] = useState(true);

  const wavesRef = useRef<HTMLDivElement>(null);
  const centerOnCursor = useRef(false);
  const cursorRef = useRef(cursor);
  const glideFrame = useRef(0);

  useEffect(() => {
    cursorRef.current = cursor;
  }, [cursor]);

  // Moves the cursor, easing it over a short glide unless it's following a drag or motion is reduced.
  const moveCursor = useCallback((to: number, glide: boolean) => {
    cancelAnimationFrame(glideFrame.current);
    const from = cursorRef.current;
    if (!glide || from === to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cursorRef.current = to;
      setCursor(to);
      return;
    }
    let startedAt: number | null = null;
    const tick = (t: number) => {
      startedAt ??= t;
      const p = Math.min(1, (t - startedAt) / glideDuration);
      const value = from + (to - from) * (1 - (1 - p) ** 3);
      cursorRef.current = value;
      setCursor(value);
      if (p < 1) glideFrame.current = requestAnimationFrame(tick);
    };
    glideFrame.current = requestAnimationFrame(tick);
  }, []);

  const months = range.end - range.start;
  const fitPpm = width / months;
  const ppm = zoom === 'fit' ? fitPpm : Math.max(zoom === 'auto' ? readablePixelsPerMonth : zoom, fitPpm);
  const x = useCallback((edge: number) => (edge - range.start) * ppm, [range.start, ppm]);

  useEffect(() => {
    const el = wavesRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const clientNow = nowEdge(new Date());
    const start = timeWindow(projects, clientNow).start;
    const target = landingSpan(clientNow);
    const total = clientNow - start;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let startedAt: number | null = null;

    const finish = () => {
      centerOnCursor.current = true;
      setNow(clientNow);
      setSimTime(clientNow);
      setDrawing(false);
      if (target) {
        setCursor(target.start);
        setSelection({ kind: 'project', id: target.project.id });
      }
    };

    const tick = (t: number) => {
      if (startedAt === null) {
        startedAt = t;
        setNow(clientNow);
      }
      const edge = start + Math.min(total, Math.floor(((t - startedAt) / drawDuration) * total));
      if (reduced || edge >= clientNow) {
        finish();
        stopListening();
        return;
      }
      setSimTime(edge);
      setCursor(target ? Math.min(edge, target.start) : edge);
      if (target && edge >= target.start) setSelection({ kind: 'project', id: target.project.id });
      frame = requestAnimationFrame(tick);
    };

    function skip() {
      cancelAnimationFrame(frame);
      finish();
      stopListening();
    }
    function stopListening() {
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    }

    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      stopListening();
    };
  }, []);

  const scrollToEdge = useCallback(
    (edge: number) => {
      const el = wavesRef.current;
      if (!el) return;
      const px = x(edge);
      if (px < el.scrollLeft || px > el.scrollLeft + el.clientWidth - 60) el.scrollLeft = px - 40;
    },
    [x],
  );

  const selectProject = useCallback(
    (id: string) => {
      const span = spans.find((s) => s.project.id === id);
      if (!span) return;
      setSelection({ kind: 'project', id });
      moveCursor(span.start, true);
      setHash(id);
      scrollToEdge(span.start);
    },
    [spans, scrollToEdge, moveCursor],
  );

  const selectGrad = useCallback(() => {
    setSelection({ kind: 'grad' });
    moveCursor(gradEdge, true);
    setHash(null);
  }, [moveCursor]);

  // Puts the cursor at a pixel offset into the waves, anywhere in time rather than on an edge.
  const placeCursor = useCallback(
    (px: number, glide: boolean) => {
      moveCursor(Math.max(range.start, Math.min(range.end, px / ppm + range.start)), glide);
      setSelection(null);
      // Checked first because Safari throttles replaceState, and a drag calls this every frame.
      if (window.location.hash) setHash(null);
    },
    [ppm, range, moveCursor],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      if (spans.length === 0) return;
      const current = selection?.kind === 'project' ? spans.findIndex((s) => s.project.id === selection.id) : -1;
      let i: number;
      if (current >= 0) i = (current + dir + spans.length) % spans.length;
      else if (dir > 0) i = Math.max(0, spans.findIndex((s) => s.start > cursor));
      else {
        const before = spans.findLastIndex((s) => s.start < cursor);
        i = before < 0 ? spans.length - 1 : before;
      }
      selectProject(spans[i].project.id);
    },
    [spans, selection, cursor, selectProject],
  );

  const zoomBy = useCallback(
    (factor: number) => {
      if (!fitPpm) return;
      centerOnCursor.current = true;
      const next = Math.min(maxPixelsPerMonth, ppm * factor);
      setZoom(next <= fitPpm ? 'fit' : next);
    },
    [fitPpm, ppm],
  );

  const zoomIn = useCallback(() => zoomBy(zoomFactor), [zoomBy]);
  const zoomOut = useCallback(() => zoomBy(1 / zoomFactor), [zoomBy]);
  const fit = useCallback(() => setZoom('fit'), []);

  useLayoutEffect(() => {
    const el = wavesRef.current;
    // While the draw-in plays, keep the cursor in view when the waves are wider than the screen.
    if ((!centerOnCursor.current && !drawing) || !el) return;
    centerOnCursor.current = false;
    el.scrollLeft = x(cursor) - el.clientWidth / 2;
  }, [x, cursor, drawing]);

  useEffect(() => {
    const el = wavesRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        zoomBy(Math.min(zoomFactor, Math.max(1 / zoomFactor, Math.exp(-e.deltaY * wheelZoomRate))));
        return;
      }
      // overscroll-x-none covers this only while the waves overflow, so also stop a sideways scroll past
      // either end here, or it moves the page instead.
      const end = el.scrollWidth - el.clientWidth;
      const pastEnd = e.deltaX < 0 ? el.scrollLeft <= 0 : el.scrollLeft >= end - 1;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && pastEnd) e.preventDefault();
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomBy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.target instanceof HTMLInputElement) return;
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    };
    const onHash = () => selectProject(window.location.hash.slice(1));
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
    };
  }, [step, selectProject]);

  return {
    now,
    lanes,
    spans,
    range,
    wavesRef,
    ppm,
    x,
    cursor,
    selection,
    simTime,
    drawing,
    selectProject,
    selectGrad,
    placeCursor,
    zoomIn,
    zoomOut,
    fit,
  };
}
