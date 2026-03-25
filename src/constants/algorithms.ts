export const ALGORITHM_ORDER = [
  'Algorithm 1',
  'Algorithm 2',
  'Algorithm 3',
  'Algorithm 4',
  'Algorithm 5',
] as const;

export type Algorithm = typeof ALGORITHM_ORDER[number];

export const ALGORITHM_COLORS = [
  '#4ecdc4', // Algorithm 1 — teal
  '#fbbf24', // Algorithm 2 — amber
  '#a78bfa', // Algorithm 3 — violet
  '#34d399', // Algorithm 4 — emerald
  '#f87171', // Algorithm 5 — coral
];

export const DONUT_LABEL_COLOR = '#e2e8f0';
export const DONUT_TRACK_COLOR = '#4e5578';
