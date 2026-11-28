import type { Project } from '@/types';

// Fixed data for the lane, path and time tests, so they don't change whenever data/projects.ts does.
const base = { org: 'O', tags: [] };

export const sampleProjects: Project[] = [
  { ...base, id: 'rig', title: 'Rig', short: 'rig', row: 'dynamics', start: '2024-01', end: '2025-05' },
  { ...base, id: 'intern', title: 'Intern', short: 'intern', row: 'digital', start: '2024-06', end: '2024-08' },
  { ...base, id: 'course', title: 'Course', short: 'course', row: 'embedded', start: '2025-08', end: '2025-12' },
  { ...base, id: 'club', title: 'Club', short: 'club', row: 'embedded', teaching: true, start: '2025-09', end: 'now' },
  { ...base, id: 'lab', title: 'Lab', short: 'lab', row: 'embedded', start: '2025-10', end: 'now' },
  { ...base, id: 'later', title: 'Later', short: 'later', row: 'digital', start: '2026-06', end: '2026-08' },
];
