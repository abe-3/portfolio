import type { RowId, YearMonth } from '@/types';

export const rows: { id: RowId; label: string; color: string }[] = [
  { id: 'fpga', label: 'fpga', color: 'var(--sig-fpga)' },
  { id: 'analog_rf', label: 'analog_rf', color: 'var(--sig-analog)' },
  { id: 'signals_ctrl', label: 'signals_ctrl', color: 'var(--sig-signals)' },
  { id: 'embedded', label: 'embedded', color: 'var(--sig-embedded)' },
  { id: 'software', label: 'software', color: 'var(--sig-software)' },
  { id: 'mechanical', label: 'mechanical', color: 'var(--sig-mechanical)' },
];

// CSS variables, set per theme in app/globals.css.
export const signalColors = {
  clk: 'var(--sig-clk)',
  reset: 'var(--sig-reset)',
  grad: 'var(--sig-grad)',
  cursor: 'var(--foreground)',
};

export const resetRelease: YearMonth = '2023-12';

export const graduation = {
  month: '2027-05' as YearMonth,
  degree: 'B.S. in Engineering',
  school: 'Harvey Mudd College',
};

// The window opens a few months before reset deasserts and runs a little past the last event,
// so the first and last transitions aren't pinned to the edges of the viewer.
export const leadMonths = 3;
export const tailMonths = 2;

export const rowHeight = 36;
export const rulerHeight = 32;
