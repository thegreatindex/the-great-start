import { goals } from '../data/mockData';
import { announceMockAction } from '../lib/mockActions';
import { GoalColumns } from '../components/goals/GoalColumns';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export function GoalsPage() {
  return (
    <div className="space-y-7">
      <SectionHeader
        eyebrow="Productivity system"
        title="Goals and habits"
        description="Priority-aware, recurring, drag/drop-ready goals organized by operating status."
        action={<Button onClick={() => announceMockAction({ title: 'Goal composer opened', detail: 'Create-goal flow is queued for the Supabase persistence pass.' })}>Create goal</Button>}
      />
      <GoalColumns goals={goals} />
    </div>
  );
}
