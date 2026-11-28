import { graduation, leadMonths, resetRelease, tailMonths } from '@/data/rows';
import type { Project, Span, YearMonth } from '@/types';

const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });

export function monthIndex(ym: YearMonth): number {
  return Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1;
}

export function yearOf(index: number): number {
  return Math.floor(index / 12);
}

export function monthOf(index: number): number {
  return ((index % 12) + 12) % 12;
}

export function monthName(index: number): string {
  return monthFormat.format(Date.UTC(yearOf(index), monthOf(index)));
}

// Takes fractional times too, since the cursor can sit partway through a month.
export function monthLabel(time: number): string {
  const index = Math.floor(time);
  return `${monthName(index)} ${yearOf(index)}`;
}

// "Now" is the rising edge that starts next month, so the current month reads as fully elapsed.
export function nowEdge(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth() + 1;
}

export function endEdge(project: Project, now: number): number {
  return project.end === 'now' ? now : monthIndex(project.end) + 1;
}

export function toSpan(project: Project, now: number): Span {
  const end = endEdge(project, now);
  return { project, start: monthIndex(project.start), end: Math.min(end, now), open: project.end === 'now' || end > now };
}

export function dateRange(project: Project): string {
  const start = monthLabel(monthIndex(project.start));
  if (project.end === 'now') return `${start} – now`;
  if (project.end === project.start) return start;
  return `${start} – ${monthLabel(monthIndex(project.end))}`;
}

export function timeWindow(projects: Project[], now: number): { start: number; end: number } {
  const starts = projects.map((p) => monthIndex(p.start));
  const ends = projects.map((p) => endEdge(p, now));
  const gradEdge = monthIndex(graduation.month);
  return {
    start: Math.min(monthIndex(resetRelease), ...starts) - leadMonths,
    end: Math.max(gradEdge + 1, now, ...ends) + tailMonths,
  };
}
