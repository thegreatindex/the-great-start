import { Plus } from 'lucide-react';
import { quickActions } from '../../data/mockData';
import { announceMockAction } from '../../lib/mockActions';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';

export function QuickActions() {
  return (
    <GlassCard>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-bone">Quick Actions</h3>
          <p className="text-sm text-bone/45">Frictionless capture</p>
        </div>
        <Plus className="text-ember-300" size={20} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        {quickActions.map((action) => (
          <Button
            key={action.id}
            variant="ghost"
            className="h-auto justify-start rounded-2xl p-4 text-left"
            onClick={() => announceMockAction({ title: `${action.label} queued`, detail: action.description })}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ember-500/15 text-ember-200">+</span>
            <span>
              <span className="block text-sm text-bone">{action.label}</span>
              <span className="block text-xs font-normal text-bone/45">{action.description}</span>
            </span>
          </Button>
        ))}
      </div>
    </GlassCard>
  );
}
