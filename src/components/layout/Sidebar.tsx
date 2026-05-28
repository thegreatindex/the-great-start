import { NavLink } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { appRoutes } from '../../app/routes';
import { cn } from '../../lib/cn';
import { userProfile } from '../../data/mockData';

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-20 hidden h-screen w-72 border-r border-white/10 bg-black/35 p-5 backdrop-blur-2xl lg:block">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-ember-500 text-lg font-black text-black shadow-glow">OS</div>
          <div>
            <p className="font-semibold text-bone">Personal OS</p>
            <p className="text-xs text-bone/45">Life command center</p>
          </div>
        </div>

        <nav className="mt-8 space-y-2">
          {appRoutes.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              end={route.path === '/'}
              className={({ isActive }) =>
                cn(
                  'focus-ring flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-bone/58 transition duration-300 hover:bg-white/[0.05] hover:text-bone',
                  isActive && 'border border-ember-400/20 bg-ember-500/10 text-ember-100 shadow-glow-soft',
                )
              }
            >
              <route.icon size={18} />
              {route.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-[1.5rem] border border-ember-400/20 bg-ember-500/10 p-4 shadow-glow-soft">
          <div className="mb-3 inline-flex rounded-full bg-black/25 p-2 text-ember-200">
            <Sparkles size={18} />
          </div>
          <p className="font-semibold text-bone">{userProfile.level}</p>
          <p className="mt-1 text-sm text-bone/50">{userProfile.streakDays} day streak. Keep the system warm.</p>
        </div>
      </div>
    </aside>
  );
}
