export type YearMonth = `${number}-${'01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12'}`;
export type RowId = 'fpga' | 'analog_rf' | 'embedded' | 'software' | 'signals_ctrl' | 'mechanical';
// Shared by every project so the same skill always reads the same way.
export type Tag =
  | 'Assembly'
  | 'C'
  | 'C++'
  | 'CAD'
  | 'Circuit design'
  | 'Communication protocols'
  | 'Controls'
  | 'CSS'
  | 'Data analysis'
  | 'Databases'
  | 'Filters'
  | 'FPGA'
  | 'JavaScript'
  | 'Machining'
  | 'MATLAB'
  | 'Microcontrollers'
  | 'Modeling'
  | 'Optimization'
  | 'Python'
  | 'React'
  | 'RF'
  | 'Sensors'
  | 'Signal processing'
  | 'Simulation'
  | 'SystemVerilog'
  | 'Teaching'
  | 'TypeScript'
  | 'Verification'
  | 'VHDL'
  | 'Web development';

export type LinkKind = 'writeup' | 'pdf' | 'code' | 'video' | 'site';

export type Project = {
  id: string;
  title: string;
  short: string;
  row: RowId;
  teaching?: boolean;
  start: YearMonth;
  end: YearMonth | 'now';
  org: string;
  // blurb describes the project or course and comes first in the panel. result is what I did on it,
  // shown after the parts list so a final project sits under its link.
  blurb?: string;
  result?: string;
  image?: string;
  // label replaces the kind's default button text, for when two links share a kind.
  links?: { kind: LinkKind; href: string; label?: string }[];
  // Sub-projects listed in the panel, for something like a course with numbered labs.
  parts?: { title: string; href?: string }[];
  tags: Tag[];
};

// A project placed on the timebase. Times are absolute month indices (year * 12 + month - 1);
// index m is the rising edge on the first of that month.
export type Span = {
  project: Project;
  start: number;
  end: number;
  open: boolean;
};

export type Lane = {
  key: string;
  row: RowId;
  label: string;
  color: string;
  spans: Span[];
  lastInRow: boolean;
};

export type Selection = { kind: 'project'; id: string } | { kind: 'grad' } | null;
