import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import type { Goal } from '../../types/domain';
import { cn } from '../../lib/cn';
import { StatusBadge } from '../ui/StatusBadge';

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: goal.id });

  return (
    <article
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'rounded-3xl border border-white/10 bg-black/20 p-4 transition duration-300 hover:border-ember-400/25 hover:bg-ember-500/[0.04]',
        isDragging && 'border-ember-400/40 bg-ember-500/10 opacity-80 shadow-glow-soft',
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <StatusBadge kind={goal.category}>{goal.category}</StatusBadge>
          <StatusBadge kind={goal.priority}>{goal.priority}</StatusBadge>
        </div>
        <button
          className="focus-ring rounded-full p-1.5 text-bone/35 transition hover:bg-white/[0.05] hover:text-ember-200"
          aria-label={`Drag ${goal.title}`}
          {...attributes}
          {...listeners}
        >
          <GripVertical size={16} />
        </button>
      </div>
      <h4 className="font-medium text-bone">{goal.title}</h4>
      <div className="mt-4 h-2 rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-ember-500 to-amber-200 shadow-[0_0_18px_rgba(249,115,22,0.45)]" style={{ width: `${goal.progress}%` }} />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-bone/45">
        <span>{goal.progress}% complete</span>
        <span>{goal.recurrence}</span>
      </div>
    </article>
  );
}
