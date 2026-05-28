import { motion } from 'framer-motion';
import { formatPercent } from '../../lib/formatters';

interface ProgressRingProps {
  label: string;
  value: number;
  target: number;
  unit: string;
  accent: string;
  size?: number;
}

export function ProgressRing({ label, value, target, unit, accent, size = 132 }: ProgressRingProps) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / target, 1);
  const offset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.09)" strokeWidth="8" fill="none" />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={accent}
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ filter: `drop-shadow(0 0 14px ${accent}66)` }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div>
            <p className="text-2xl font-semibold text-bone">{formatPercent(progress * 100)}</p>
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-bone/45">{unit}</p>
          </div>
        </div>
      </div>
      <div>
        <p className="font-medium text-bone">{label}</p>
        <p className="text-xs text-bone/50">{value} / {target}</p>
      </div>
    </div>
  );
}
