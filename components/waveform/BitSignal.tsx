import { bitPoints, toPath, type Levels, type Scale } from '@/lib/paths';

type Props = {
  from: number;
  to: number;
  initial: boolean;
  toggleAt: number;
  color: string;
  x: Scale;
  levels: Levels;
  label?: string;
  selected?: boolean;
  onSelect?: () => void;
};

export function BitSignal({ from, to, initial, toggleAt, color, x, levels, label, selected, onSelect }: Props) {
  const path = (
    <path
      d={toPath(bitPoints(from, to, initial, [toggleAt], x, levels))}
      fill="none"
      style={{ stroke: color }}
      strokeWidth={selected ? 3 : onSelect ? 2 : 1.6}
      className="group-focus-visible:[stroke-width:3]"
    />
  );
  if (!onSelect) return path;

  const hitTop = levels.high - 9;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      className="group cursor-pointer outline-none"
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <title>{label}</title>
      <rect x={x(toggleAt) - 4} y={hitTop} width={x(to) - x(toggleAt) + 4} height={levels.low - levels.high + 18} fill="transparent" />
      {path}
    </g>
  );
}
