'use client';

import { Button, ButtonGroup, Card, Toolbar, Typography } from '@heroui/react';
import { memo, useRef, type PointerEvent } from 'react';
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

  const offsetX = (e: { clientX: number; currentTarget: HTMLDivElement }) => e.clientX - e.currentTarget.getBoundingClientRect().left;

  // Mouse and pen drag anywhere on the waves. Touch drags only on the ruler, so swiping the waves
  // still scrolls them sideways.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const onRuler = e.clientY - e.currentTarget.getBoundingClientRect().top < rulerHeight;
    if (e.pointerType === 'touch' && !onRuler) return;
    drag.current = { pointerId: e.pointerId, startX: e.clientX, dragging: onRuler };
    dragged.current = false;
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
        <Toolbar aria-label="Waveform" className="w-full flex-wrap justify-start gap-x-5 gap-y-2 rounded-none border-b border-border px-3.5 py-2 font-mono text-sm text-muted">
          <span>portfolio.vcd</span>
          <span>
            cursor <b className="font-semibold text-foreground">{monthLabel(cursor)}</b>
          </span>
          <span className="flex items-center gap-x-4">
            <LegendKey style="solid">project</LegendKey>
            <LegendKey style="dashed">teaching</LegendKey>
          </span>
          <div className="ml-auto">
            <ButtonGroup size="sm" variant="tertiary">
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
          </div>
        </Toolbar>

        <div className="grid grid-cols-[108px_minmax(0,1fr)] font-mono text-xs leading-none min-[600px]:grid-cols-[132px_150px_minmax(0,1fr)] min-[600px]:text-[13px]">
          <div>
            <div className="flex h-8 items-center bg-surface-secondary px-2 text-muted min-[600px]:px-3">Signals</div>
            {rows.map((r) => (
              <div
                key={r.key}
                style={{ color: r.color }}
                className={`flex h-9 items-center truncate border-b px-2 min-[600px]:px-3 ${r.groupEnd ? 'border-border' : 'border-separator'} ${r.key === selectedKey ? 'bg-default' : ''}`}
              >
                {r.label}
              </div>
            ))}
          </div>

          <div className="hidden border-l border-border min-[600px]:block" aria-label="Values at cursor">
            <div className="flex h-8 items-center bg-surface-secondary px-3 text-muted">Value</div>
            {rows.map((r) => (
              <div
                key={r.key}
                style={{ color: r.value === null ? 'var(--wave-z)' : r.color }}
                className="flex h-9 items-center border-b border-separator px-3"
                title={r.value ?? undefined}
              >
                <span className="truncate">{r.value ?? 'z'}</span>
              </div>
            ))}
          </div>

          <div ref={wavesRef} className="overflow-x-auto border-l border-border" style={{ height }}>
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

      <Typography.Paragraph color="muted" size="sm" className="mt-2.5">
        Click a segment to open a project. Drag along the timeline to slide the cursor (on a touch screen, drag along the dates at the top).
        Dashed segments are teaching. Arrow keys step through projects.
      </Typography.Paragraph>

      <ProjectPanel
        selection={selection}
        cursor={cursor}
        spans={spans}
        onPick={selectProject}
      />
    </section>
  );
}

function LegendKey({ style, children }: { style: 'solid' | 'dashed'; children: string }) {
  const line = style === 'solid' ? 'border-t-2 border-muted' : 'border-t-2 border-dashed border-muted';
  return (
    <span className="flex items-center gap-1.5">
      <i className={`inline-block w-[18px] ${line}`} />
      {children}
    </span>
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
