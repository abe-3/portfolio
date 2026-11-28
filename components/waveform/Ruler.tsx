import { memo } from 'react';
import { rulerHeight } from '@/data/rows';
import { monthName, monthOf, yearOf } from '@/lib/time';
import type { Scale } from '@/lib/paths';

const yearLabelRoom = 40;
const edgeGridPpm = 10;
const monthLabelPpm = 26;

type Props = { from: number; to: number; ppm: number; x: Scale; width: number; height: number };

export const Ruler = memo(function Ruler({ from, to, ppm, x, width, height }: Props) {
  const ticks = [];
  for (let m = from; m < to; m++) {
    const px = x(m) + 0.5;
    const isYear = monthOf(m) === 0;
    // The first, partial year gets a label only if it fits before the next January.
    const labelFirstYear = m === from && !isYear && ppm * (12 - monthOf(m)) > yearLabelRoom;
    ticks.push(
      <g key={m}>
        {isYear || labelFirstYear ? (
          <>
            <line x1={px} x2={px} y1={0} y2={height} style={{ stroke: 'var(--border)' }} />
            <text x={px + 4} y={13} style={{ fill: 'var(--foreground)' }} fontSize={11} fontWeight={600}>
              {yearOf(m)}
            </text>
          </>
        ) : (
          <>
            <line x1={px} x2={px} y1={rulerHeight - 6} y2={rulerHeight} style={{ stroke: 'var(--muted)' }} />
            {ppm >= edgeGridPpm && <line x1={px} x2={px} y1={rulerHeight} y2={height} style={{ stroke: 'var(--separator)' }} />}
          </>
        )}
        {ppm >= monthLabelPpm && (
          <text x={px + 3} y={27} style={{ fill: 'var(--muted)' }} fontSize={10}>
            {monthName(m)}
          </text>
        )}
      </g>,
    );
  }
  return (
    <g aria-hidden="true">
      <rect width={width} height={rulerHeight} style={{ fill: 'var(--surface-secondary)' }} />
      {ticks}
    </g>
  );
});
