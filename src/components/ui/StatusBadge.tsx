import { cn } from '../../lib/cn';
import type { GoalCategory, GoalStatus, Priority } from '../../types/domain';

type BadgeKind = GoalStatus | Priority | GoalCategory | 'default';

const styles: Record<BadgeKind, string> = {
  default: 'border-white/10 bg-white/[0.04] text-bone/70',
  planned: 'border-white/10 bg-white/[0.04] text-bone/60',
  active: 'border-ember-400/30 bg-ember-500/10 text-ember-200',
  completed: 'border-green-300/20 bg-green-400/10 text-green-200',
  low: 'border-white/10 bg-white/[0.04] text-bone/55',
  medium: 'border-amber-300/20 bg-amber-300/10 text-amber-100',
  high: 'border-orange-400/30 bg-orange-400/10 text-orange-100',
  critical: 'border-red-300/25 bg-red-400/10 text-red-100',
  fitness: 'border-orange-300/25 bg-orange-500/10 text-orange-100',
  nutrition: 'border-amber-300/25 bg-amber-400/10 text-amber-100',
  productivity: 'border-stone-100/20 bg-white/[0.06] text-stone-100',
  life: 'border-zinc-200/20 bg-zinc-200/10 text-zinc-100',
  recovery: 'border-yellow-200/20 bg-yellow-300/10 text-yellow-100',
};

interface StatusBadgeProps {
  children: React.ReactNode;
  kind?: BadgeKind;
  className?: string;
}

export function StatusBadge({ children, kind = 'default', className }: StatusBadgeProps) {
  return (
    <span className={cn('inline-flex rounded-full border px-2.5 py-1 text-xs font-medium capitalize', styles[kind], className)}>
      {children}
    </span>
  );
}
