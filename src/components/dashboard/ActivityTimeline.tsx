import { recentActivity } from '../../data/mockData';
import { GlassCard } from '../ui/GlassCard';

export function ActivityTimeline() {
  return (
    <GlassCard>
      <h3 className="font-semibold text-bone">Recent Activity</h3>
      <div className="mt-5 space-y-4">
        {recentActivity.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-ember-400 shadow-[0_0_18px_rgba(249,115,22,0.8)]" />
            <div className="min-w-0 flex-1 border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
              <div className="flex items-center justify-between gap-3">
                <p className="truncate text-sm font-medium text-bone">{item.title}</p>
                <p className="text-xs text-bone/40">{item.time}</p>
              </div>
              <p className="mt-1 text-sm text-bone/45">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
