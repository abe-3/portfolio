import { busPoints, maxSlope, segmentLabel, toPolygon, type Scale } from '@/lib/paths';
import type { Lane } from '@/types';

const halfHeight = 10;

type Props = {
  lane: Lane;
  from: number;
  to: number;
  mid: number;
  x: Scale;
  selectedId: string | null;
  onSelect: (id: string) => void;
};

function idleGaps(lane: Lane, from: number, to: number): [number, number][] {
  const gaps: [number, number][] = [];
  let at = from;
  for (const span of lane.spans) {
    if (span.start > at) gaps.push([at, span.start]);
    at = span.end;
  }
  if (at < to) gaps.push([at, to]);
  return gaps;
}

export function BusSignal({ lane, from, to, mid, x, selectedId, onSelect }: Props) {
  return (
    <g>
      {idleGaps(lane, from, to).map(([a, b]) => (
        <line key={a} x1={x(a)} x2={x(b)} y1={mid} y2={mid} style={{ stroke: lane.color }} strokeOpacity={0.4} strokeWidth={1.3} />
      ))}
      {lane.spans.map(({ project, start, end, open }) => {
        const x0 = x(start);
        const x1 = x(end);
        const selected = project.id === selectedId;
        const label = segmentLabel(project.title, project.short, x1 - x0);
        return (
          <g
            key={project.id}
            role="button"
            tabIndex={0}
            aria-label={project.title}
            aria-pressed={selected}
            className="group cursor-pointer outline-none"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project.id);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(project.id);
              }
            }}
          >
            <title>{project.title}</title>
            <polygon
              points={toPolygon(busPoints(x0, x1, open, mid, halfHeight))}
              style={{ fill: lane.color, stroke: lane.color }}
              strokeWidth={selected ? 2.4 : 1.4}
              strokeDasharray={project.teaching ? '4 3' : undefined}
              className={
                selected
                  ? '[fill-opacity:0.32]'
                  : '[fill-opacity:0.13] group-hover:[fill-opacity:0.24] group-focus-visible:[fill-opacity:0.24] group-focus-visible:[stroke-width:2.4]'
              }
            />
            {label && (
              <text x={x0 + Math.min(maxSlope, (x1 - x0) / 3) + 4} y={mid + 4} style={{ fill: 'var(--foreground)' }} fontSize={12} className="pointer-events-none">
                {label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}
