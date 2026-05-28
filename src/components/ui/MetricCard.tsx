import { ArrowUpRight } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { formatNumber } from '../../lib/formatters';

interface MetricCardProps {
  label: string;
  value: number;
  unit: string;
  trend: string;
  accent: string;
  delay?: number;
}

export function MetricCard({ label, value, unit, trend, accent, delay }: MetricCardProps) {
  return (
    <GlassCard delay={delay} className="min-h-40">
      <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${accent} opacity-15 blur-2xl`} />
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm text-bone/55">{label}</p>
        <span className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-ember-300">
          <ArrowUpRight size={16} />
        </span>
      </div>
      <div className="mt-7">
        <p className="text-4xl font-semibold tracking-tight text-bone">
          {formatNumber(value)} <span className="text-base font-medium text-bone/45">{unit}</span>
        </p>
        <p className="mt-2 text-sm text-bone/50">{trend}</p>
      </div>
    </GlassCard>
  );
}
