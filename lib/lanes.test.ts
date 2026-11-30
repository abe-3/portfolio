import { describe, expect, it } from 'vitest';
import { sampleProjects as projects } from '@/lib/sampleProjects';
import { buildLanes, packLanes } from '@/lib/lanes';
import { monthIndex } from '@/lib/time';

describe('packLanes', () => {
  it('reuses a lane once the previous item has ended', () => {
    const lanes = packLanes([
      { start: 0, end: 3 },
      { start: 1, end: 2 },
      { start: 3, end: 5 },
      { start: 2, end: 4 },
    ]);
    expect(lanes).toEqual([
      [{ start: 0, end: 3 }, { start: 3, end: 5 }],
      [{ start: 1, end: 2 }, { start: 2, end: 4 }],
    ]);
  });

  it('never puts overlapping items in one lane', () => {
    for (const lane of buildLanes(projects, monthIndex('2026-12'))) {
      for (let i = 1; i < lane.spans.length; i++) {
        expect(lane.spans[i - 1].end).toBeLessThanOrEqual(lane.spans[i].start);
      }
    }
  });
});

describe('buildLanes', () => {
  const lanes = buildLanes(projects, monthIndex('2026-12'));

  it('indexes lanes only when a row splits', () => {
    expect(lanes.filter((l) => l.row === 'fpga').map((l) => l.label)).toEqual(['fpga']);
    expect(lanes.filter((l) => l.row === 'embedded').map((l) => l.label)).toEqual(['embedded[0]', 'embedded[1]', 'embedded[2]']);
  });

  it('skips projects that have not started yet', () => {
    const early = buildLanes(projects, monthIndex('2024-02'));
    expect(early.flatMap((l) => l.spans).map((s) => s.project.id)).toEqual(['rig']);
    expect(early.map((l) => l.label)).toEqual(['fpga', 'analog_rf', 'signals_ctrl', 'embedded', 'software', 'mechanical']);
  });
});
