import { rows } from '@/data/rows';
import { toSpan } from '@/lib/time';
import type { Lane, Project } from '@/types';

export function packLanes<T extends { start: number; end: number }>(items: T[]): T[][] {
  const lanes: T[][] = [];
  for (const item of [...items].sort((a, b) => a.start - b.start)) {
    const free = lanes.find((lane) => {
      const last = lane.at(-1);
      return last !== undefined && last.end <= item.start;
    });
    if (free) free.push(item);
    else lanes.push([item]);
  }
  return lanes;
}

// Projects that haven't started by `now` have nothing to draw yet, so they take no lane.
export function buildLanes(projects: Project[], now: number): Lane[] {
  return rows.flatMap((row) => {
    const spans = projects
      .filter((p) => p.row === row.id)
      .map((p) => toSpan(p, now))
      .filter((s) => s.start < now);
    const packed = packLanes(spans);
    if (packed.length === 0) packed.push([]);
    return packed.map((laneSpans, i) => ({
      key: `${row.id}-${i}`,
      row: row.id,
      label: packed.length > 1 ? `${row.label}[${i}]` : row.label,
      color: row.color,
      spans: laneSpans,
      lastInRow: i === packed.length - 1,
    }));
  });
}
