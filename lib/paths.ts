export type Point = [x: number, y: number];
export type Scale = (edge: number) => number;
export type Levels = { high: number; low: number };

export function toPath(points: Point[]): string {
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${round(x)} ${round(y)}`).join(' ');
}

export function toPolygon(points: Point[]): string {
  return points.map(([x, y]) => `${round(x)},${round(y)}`).join(' ');
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

// Starts low so the very first rising edge, at the window start, is drawn as a transition.
export function clockPoints(from: number, to: number, x: Scale, { high, low }: Levels): Point[] {
  const points: Point[] = [[x(from), low]];
  for (let m = from; m < to; m++) {
    points.push([x(m), high], [x(m + 0.5), high], [x(m + 0.5), low], [x(m + 1), low]);
  }
  return points;
}

// A one-bit signal that holds `initial` and toggles at each edge in `toggles`.
export function bitPoints(from: number, to: number, initial: boolean, toggles: number[], x: Scale, { high, low }: Levels): Point[] {
  let level = initial;
  const points: Point[] = [[x(from), level ? high : low]];
  for (const edge of toggles) {
    if (edge <= from || edge >= to) continue;
    points.push([x(edge), level ? high : low]);
    level = !level;
    points.push([x(edge), level ? high : low]);
  }
  points.push([x(to), level ? high : low]);
  return points;
}

export const maxSlope = 5;

// A bus value: a hexagon whose sloped sides cross the mid-line exactly on the start and end edges,
// so back-to-back values meet in an X centered on the shared edge. An open segment (still running)
// ends in a vertical side instead of a point.
export function busPoints(x0: number, x1: number, open: boolean, mid: number, halfHeight: number): Point[] {
  const slope = Math.min(maxSlope, (x1 - x0) / 3);
  const top = mid - halfHeight;
  const bottom = mid + halfHeight;
  const left: Point[] = [[x0, mid], [x0 + slope, top]];
  const right: Point[] = open
    ? [[x1, top], [x1, bottom]]
    : [[x1 - slope, top], [x1, mid], [x1 - slope, bottom]];
  return [...left, ...right, [x0 + slope, bottom]];
}

const charWidth = 7.4;
const labelPadding = 14;

export function fitLabel(text: string, width: number): string {
  const chars = Math.floor((width - labelPadding) / charWidth);
  if (chars < 3) return '';
  return text.length > chars ? `${text.slice(0, chars - 1)}…` : text;
}

// The full title when it fits (zoomed in, or a long segment), otherwise the short name.
export function segmentLabel(title: string, short: string, width: number): string {
  return fitLabel(title, width) === title ? title : fitLabel(short, width);
}
