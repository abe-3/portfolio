import { describe, expect, it } from 'vitest';
import { sampleProjects as projects } from '@/lib/sampleProjects';
import { buildLanes } from '@/lib/lanes';
import { bitPoints, busPoints, clockPoints, fitLabel, maxSlope, segmentLabel, type Point } from '@/lib/paths';
import { monthIndex } from '@/lib/time';

const ppm = 23.7;
const x = (edge: number) => edge * ppm;
const levels = { high: 9, low: 27 };
const onEdge = (px: number) => Math.abs(px / ppm - Math.round(px / ppm)) < 1e-9;

// Pairs of consecutive points that share an x but change y: the vertical transitions.
function verticals(points: Point[]): number[] {
  return points.slice(1).filter(([px, py], i) => px === points[i][0] && py !== points[i][1]).map(([px]) => px);
}

describe('clockPoints', () => {
  it('rises on every edge and falls half a period later', () => {
    const v = verticals(clockPoints(0, 4, x, levels));
    expect(v).toEqual([0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].map(x));
  });
});

describe('bitPoints', () => {
  it('toggles only on integer month edges', () => {
    const points = bitPoints(0, 10, true, [3, 7], x, levels);
    const v = verticals(points);
    expect(v).toEqual([3, 7].map(x));
    expect(points.at(-1)).toEqual([x(10), levels.high]);
  });

  it('ignores toggles outside the window', () => {
    expect(verticals(bitPoints(5, 10, false, [2, 12], x, levels))).toEqual([]);
  });
});

describe('busPoints', () => {
  it('crosses the mid-line exactly on the start and end edges', () => {
    const mid = 18;
    for (const span of buildLanes(projects, monthIndex('2026-12')).flatMap((l) => l.spans)) {
      const points = busPoints(x(span.start), x(span.end), span.open, mid, 10);
      const crossings = points.filter(([, py]) => py === mid).map(([px]) => px);
      expect(crossings.every(onEdge)).toBe(true);
      expect(crossings[0]).toBe(x(span.start));
      if (!span.open) expect(crossings[1]).toBe(x(span.end));
      for (const [px] of points) expect(px).toBeGreaterThanOrEqual(x(span.start));
      for (const [px] of points) expect(px).toBeLessThanOrEqual(x(span.end));
    }
  });

  it('ends open segments with a vertical side on the now edge', () => {
    const points = busPoints(0, 100, true, 18, 10);
    expect(points.filter(([px]) => px === 100)).toHaveLength(2);
    expect(points.some(([px, py]) => px === 100 && py === 18)).toBe(false);
  });

  it('narrows the slope on short segments', () => {
    const points = busPoints(0, 6, false, 18, 10);
    expect(points[1][0]).toBe(2);
    expect(busPoints(0, 300, false, 18, 10)[1][0]).toBe(maxSlope);
  });
});

describe('fitLabel', () => {
  it('truncates with an ellipsis and hides when under 3 characters fit', () => {
    expect(fitLabel('serdes_sim', 200)).toBe('serdes_sim');
    expect(fitLabel('serdes_sim', 14 + 7.4 * 5)).toBe('serd…');
    expect(fitLabel('serdes_sim', 30)).toBe('');
  });
});

describe('segmentLabel', () => {
  it('shows the full title only when it fits', () => {
    expect(segmentLabel('Control Theory', 'Controls', 200)).toBe('Control Theory');
    expect(segmentLabel('Control Theory', 'Controls', 90)).toBe('Controls');
    expect(segmentLabel('Control Theory', 'Controls', 14 + 7.4 * 5)).toBe('Cont…');
  });
});
