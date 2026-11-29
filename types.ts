export type YearMonth = `${number}-${'01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12'}`;
export type RowId = 'fpga' | 'analog_rf' | 'embedded' | 'software' | 'dynamics';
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
  // blurb describes the project or course; result is what I did on it. The panel shows result first.
  blurb?: string;
  result?: string;
  image?: string;
  links?: { kind: LinkKind; href: string }[];
  // Sub-projects listed in the panel, for something like a course with numbered labs.
  parts?: { title: string; href?: string }[];
  tags: string[];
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
