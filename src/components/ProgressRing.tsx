import React from 'react';

interface ProgressRingProps {
  pct: number;
  colorClass: string;
  size?: number;
  stroke?: number;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  pct,
  colorClass,
  size = 56,
  stroke = 5
}) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = circ - (clamped / 100) * circ;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="-rotate-90 shrink-0"
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        className="text-light-surface-container-high dark:text-dark-surface-container-high"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        className={`ring-progress ${colorClass}`}
      />
    </svg>
  );
};
