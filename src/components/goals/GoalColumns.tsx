import { DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { Goal, GoalStatus } from '../../types/domain';
import { announceMockAction } from '../../lib/mockActions';
import { GlassCard } from '../ui/GlassCard';
import { GoalCard } from './GoalCard';

const labels: Record<GoalStatus, string> = {
  planned: 'Planned',
  active: 'Active',
  completed: 'Completed',
};

interface GoalColumnsProps {
  goals: Goal[];
}

export function GoalColumns({ goals }: GoalColumnsProps) {
  const statuses: GoalStatus[] = ['planned', 'active', 'completed'];
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.over || event.active.id === event.over.id) return;
    announceMockAction({ title: 'Goal order previewed', detail: 'Drag/drop sensors are wired for the local MVP; persistence comes with Supabase.' });
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="grid gap-4 lg:grid-cols-3">
        {statuses.map((status) => {
          const filtered = goals.filter((goal) => goal.status === status).sort((a, b) => a.sortOrder - b.sortOrder);
          return (
            <GlassCard key={status} className="min-h-96">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-semibold text-bone">{labels[status]}</h3>
                <span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-bone/45">{filtered.length}</span>
              </div>
              <SortableContext items={filtered.map((goal) => goal.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {filtered.map((goal) => <GoalCard key={goal.id} goal={goal} />)}
                </div>
              </SortableContext>
            </GlassCard>
          );
        })}
      </div>
    </DndContext>
  );
}
