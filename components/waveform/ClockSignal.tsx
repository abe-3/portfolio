import { signalColors } from '@/data/rows';
import { clockPoints, toPath, type Levels, type Scale } from '@/lib/paths';

type Props = { from: number; to: number; x: Scale; levels: Levels };

export function ClockSignal({ from, to, x, levels }: Props) {
  return <path d={toPath(clockPoints(from, to, x, levels))} fill="none" style={{ stroke: signalColors.clk }} strokeWidth={1.6} />;
}
