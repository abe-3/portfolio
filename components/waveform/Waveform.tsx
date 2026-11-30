'use client';

import { Button, ButtonGroup, Card, Toolbar, Typography } from '@heroui/react';
import { memo, useRef, useState, type PointerEvent } from 'react';
import { ProjectPanel } from '@/components/ProjectPanel';
import { resetRelease, rowHeight, rulerHeight, signalColors } from '@/data/rows';
import type { Scale } from '@/lib/paths';
import type { Lane } from '@/types';
import { monthIndex, monthLabel } from '@/lib/time';
import { BitSignal } from './BitSignal';
import { BusSignal } from './BusSignal';
import { ClockSignal } from './ClockSignal';
import { Cursor } from './Cursor';
import { Ruler } from './Ruler';
import { gradEdge, useWaveform } from './useWaveform';

const resetEdge = monthIndex(resetRelease);
const gradLabel = `Graduation, ${monthLabel(gradEdge)}`;
// How far a mouse has to move before a press on the waves becomes a drag instead of a click.
const dragThreshold = 4;

type Drag = { pointerId: number; startX: number; dragging: boolean };

const top = (i: number) => rulerHeight + i * rowHeight;
const levels = (i: number) => ({ high: top(i) + 9, low: top(i) + rowHeight - 9 });

type NameRow = { key: string; label: string; color: string; groupEnd: boolean; value: string | null };

// Heights match rulerHeight (h-8) and rowHeight (h-9), so the columns line up with the drawing.
const cell = 'flex items-center px-2 sm:px-3';
const rowCell = (row: NameRow, selected = false) =>
  `${cell} h-9 border-b ${row.groupEnd ? '' : 'border-separator'} ${selected ? 'bg-default' : ''}`;

export function Waveform({ buildNow }: { buildNow: number }) {
  const {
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
  } = useWaveform(buildNow);

  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState(0);

  const offsetX = (e: { clientX: number; currentTarget: HTMLDivElement }) => e.clientX - e.currentTarget.getBoundingClientRect().left;

  // Mouse and pen drag anywhere on the waves. Touch drags only on the ruler, so swiping the waves
  // still scrolls them sideways.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const onRuler = e.clientY - e.currentTarget.getBoundingClientRect().top < rulerHeight;
    if (e.pointerType === 'touch' && !onRuler) return;
    drag.current = { pointerId: e.pointerId, startX: e.clientX, dragging: onRuler };
    dragged.current = false;
    setPanelHeight(panelRef.current?.offsetHeight ?? 0);
    if (onRuler) {
      e.currentTarget.setPointerCapture(e.pointerId);
      placeCursor(offsetX(e), false);
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if (!d.dragging) {
      if (Math.abs(e.clientX - d.startX) < dragThreshold) return;
      d.dragging = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    dragged.current = true;
    placeCursor(offsetX(e), false);
  };

  const endDrag = () => {
    drag.current = null;
  };

  const selectedId = selection?.kind === 'project' ? selection.id : null;
  const selectedLane = lanes.find((l) => l.spans.some((s) => s.project.id === selectedId));
  const selectedKey = selection?.kind === 'grad' ? 'grad' : selectedLane?.key;

  const rows: NameRow[] = [
    { key: 'clk', label: 'clk', color: signalColors.clk, groupEnd: true, value: '1' },
    { key: 'reset', label: 'reset', color: signalColors.reset, groupEnd: true, value: cursor < resetEdge ? '1' : '0' },
    ...lanes.map((lane) => ({
      key: lane.key,
      label: lane.label,
      color: lane.color,
      groupEnd: lane.lastInRow,
      value: lane.spans.find((s) => s.start <= cursor && cursor < s.end)?.project.short ?? null,
    })),
    { key: 'grad', label: 'grad', color: signalColors.grad, groupEnd: false, value: cursor >= gradEdge ? '1' : '0' },
  ];

  const width = Math.floor((range.end - range.start) * ppm);
  const height = rulerHeight + rows.length * rowHeight;
  const selectedRow = rows.findIndex((r) => r.key === selectedKey);

  return (
    <section aria-label="Project timeline">
      <Card className="gap-0 overflow-hidden p-0">
        <Toolbar aria-label="Waveform" className="flex w-full flex-wrap gap-4 border-b px-3 py-2 font-mono">
          <Typography.Paragraph size="sm" color="muted" className="max-sm:hidden">
            portfolio.vcd
          </Typography.Paragraph>
          <Typography.Paragraph size="sm" color="muted">
            cursor <b className="text-foreground">{monthLabel(cursor)}</b>
          </Typography.Paragraph>
          <ButtonGroup size="sm" variant="tertiary" className="ml-auto">
            <Button isIconOnly aria-label="Zoom out" onPress={zoomOut}>
              −
            </Button>
            <Button onPress={fit}>
              <ButtonGroup.Separator />
              Fit
            </Button>
            <Button isIconOnly aria-label="Zoom in" onPress={zoomIn}>
              <ButtonGroup.Separator />+
            </Button>
          </ButtonGroup>
        </Toolbar>

        <div className="grid grid-cols-[108px_minmax(0,1fr)] font-mono text-xs sm:grid-cols-[132px_150px_minmax(0,1fr)]">
          <div>
            <div className={`${cell} h-8 bg-surface-secondary text-muted`}>Signals</div>
            {rows.map((r) => (
              <div
                key={r.key}
                style={{ color: r.color }}
                className={rowCell(r, r.key === selectedKey)}
              >
                {r.label}
              </div>
            ))}
          </div>

          <div className="border-l max-sm:hidden" aria-label="Values at cursor">
            <div className={`${cell} h-8 bg-surface-secondary text-muted`}>Value</div>
            {rows.map((r) => (
              <div
                key={r.key}
                style={{ color: r.value === null ? 'var(--wave-z)' : r.color }}
                className={rowCell(r)}
                title={r.value ?? undefined}
              >
                <span className="truncate">{r.value ?? 'z'}</span>
              </div>
            ))}
          </div>

          <div ref={wavesRef} className="overflow-x-auto overflow-y-hidden overscroll-x-none border-l">
            {width > 0 && (
              <div
                className="relative select-none"
                style={{ width, height }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onClick={(e) => {
                  // A drag that started on a segment ends here rather than on the segment, so skip it.
                  if (dragged.current) dragged.current = false;
                  else placeCursor(offsetX(e), true);
                }}
              >
                <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block font-mono">
                  <defs>
                    <pattern id="future" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <line x1={0} y1={0} x2={0} y2={7} style={{ stroke: 'var(--wave-hatch)' }} strokeWidth={3} />
                    </pattern>
                    <clipPath id="sim-time">
                      <rect width={drawing ? x(simTime) : width} height={height} />
                    </clipPath>
                  </defs>

                  {selectedRow >= 0 && <rect y={top(selectedRow)} width={width} height={rowHeight} style={{ fill: 'var(--default)' }} />}
                  {rows.map((r, i) => (
                    <line key={r.key} x1={0} x2={width} y1={top(i + 1) - 0.5} y2={top(i + 1) - 0.5} style={{ stroke: r.groupEnd ? 'var(--border)' : 'var(--separator)' }} />
                  ))}
                  <Ruler from={range.start} to={range.end} ppm={ppm} x={x} width={width} height={height} />
                  <rect x={x(now)} y={rulerHeight} width={width - x(now)} height={height - rulerHeight} fill="url(#future)" className="pointer-events-none" />

                  <g clipPath="url(#sim-time)">
                    <SignalLayer
                      from={range.start}
                      to={range.end}
                      x={x}
                      lanes={lanes}
                      selectedId={selectedId}
                      gradSelected={selection?.kind === 'grad'}
                      onSelect={selectProject}
                      onSelectGrad={selectGrad}
                    />
                  </g>

                  <Cursor x={x(cursor)} height={height} />
                </svg>
                <div aria-hidden className="absolute inset-x-0 top-0 cursor-ew-resize touch-none" style={{ height: rulerHeight }} />
              </div>
            )}
          </div>
        </div>
      </Card>

      <Typography.Paragraph color="muted" size="sm" className="mt-2">
        Drag across the timeline! Click on projects.
      </Typography.Paragraph>

      {/* Until something is selected, the space below never gets shorter than it was when the drag began, so the page can't jump. */}
      <div ref={panelRef} style={{ minHeight: selection ? undefined : panelHeight }}>
        <ProjectPanel selection={selection} cursor={cursor} spans={spans} onPick={selectProject} />
      </div>
    </section>
  );
}

type SignalLayerProps = {
  from: number;
  to: number;
  x: Scale;
  lanes: Lane[];
  selectedId: string | null;
  gradSelected: boolean;
  onSelect: (id: string) => void;
  onSelectGrad: () => void;
};

// Memoized so dragging the cursor redraws only the cursor and the value column, not every signal.
const SignalLayer = memo(function SignalLayer({ from, to, x, lanes, selectedId, gradSelected, onSelect, onSelectGrad }: SignalLayerProps) {
  return (
    <>
      <ClockSignal from={from} to={to} x={x} levels={levels(0)} />
      <BitSignal from={from} to={to} initial toggleAt={resetEdge} color={signalColors.reset} x={x} levels={levels(1)} />
      {lanes.map((lane, i) => (
        <BusSignal key={lane.key} lane={lane} from={from} to={to} mid={top(i + 2) + rowHeight / 2} x={x} selectedId={selectedId} onSelect={onSelect} />
      ))}
      <BitSignal
        from={from}
        to={to}
        initial={false}
        toggleAt={gradEdge}
        color={signalColors.grad}
        x={x}
        levels={levels(lanes.length + 2)}
        label={gradLabel}
        selected={gradSelected}
        onSelect={onSelectGrad}
      />
    </>
  );
});
