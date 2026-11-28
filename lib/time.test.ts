import { describe, expect, it } from 'vitest';
import { sampleProjects as projects } from '@/lib/sampleProjects';
import { dateRange, monthIndex, monthLabel, nowEdge, timeWindow, toSpan } from '@/lib/time';
import type { Project } from '@/types';

const base: Project = { id: 'x', title: 'X', short: 'x', row: 'digital', org: 'O', start: '2025-09', end: 'now', tags: [] };

describe('time', () => {
  it('round-trips month indices to labels', () => {
    expect(monthLabel(monthIndex('2023-09'))).toBe('Sep 2023');
    expect(monthLabel(monthIndex('2027-01'))).toBe('Jan 2027');
    expect(monthLabel(monthIndex('2025-12') + 0.97)).toBe('Dec 2025');
    expect(monthIndex('2024-01') - monthIndex('2023-12')).toBe(1);
  });

  it('puts now on the edge that starts next month', () => {
    expect(nowEdge(new Date(2026, 10, 27))).toBe(monthIndex('2026-12'));
    expect(nowEdge(new Date(2026, 11, 1))).toBe(monthIndex('2027-01'));
  });

  it('draws running projects up to now with an open side', () => {
    const now = monthIndex('2026-12');
    expect(toSpan(base, now)).toMatchObject({ start: monthIndex('2025-09'), end: now, open: true });
    expect(toSpan({ ...base, end: '2027-05' }, now)).toMatchObject({ end: now, open: true });
    expect(toSpan({ ...base, end: '2025-10' }, now)).toMatchObject({ end: monthIndex('2025-11'), open: false });
  });

  it('formats date ranges', () => {
    expect(dateRange(base)).toBe('Sep 2025 – now');
    expect(dateRange({ ...base, end: '2025-09' })).toBe('Sep 2025');
    expect(dateRange({ ...base, end: '2026-05' })).toBe('Sep 2025 – May 2026');
  });

  it('derives the Sep 2023 to Jul 2027 window from the data', () => {
    const w = timeWindow(projects, monthIndex('2026-12'));
    expect(monthLabel(w.start)).toBe('Sep 2023');
    expect(monthLabel(w.end - 1)).toBe('Jul 2027');
  });
});
