import { rulerHeight, signalColors } from '@/data/rows';

export function Cursor({ x, height }: { x: number; height: number }) {
  return (
    <g className="pointer-events-none" style={{ fill: signalColors.cursor, stroke: signalColors.cursor }}>
      <line x1={x} x2={x} y1={0} y2={height} strokeWidth={1.5} />
      {/* Grab handle on the ruler, where the cursor can be dragged on touch screens too. */}
      <polygon strokeWidth={0} points={`${x - 6},${rulerHeight - 11} ${x + 6},${rulerHeight - 11} ${x},${rulerHeight - 3}`} />
    </g>
  );
}
