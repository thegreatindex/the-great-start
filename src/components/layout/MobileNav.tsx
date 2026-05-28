import { NavLink } from 'react-router-dom';
import { appRoutes } from '../../app/routes';
import { cn } from '../../lib/cn';

export function MobileNav() {
  return (
    <nav className="fixed inset-x-3 bottom-3 z-30 rounded-[1.5rem] border border-white/10 bg-black/70 p-2 shadow-glass backdrop-blur-2xl lg:hidden">
      <div className="grid grid-cols-4 gap-1 sm:grid-cols-8">
        {appRoutes.map((route) => (
          <NavLink
            key={route.path}
            to={route.path}
            end={route.path === '/'}
            aria-label={route.label}
            className={({ isActive }) =>
              cn(
                'focus-ring grid place-items-center gap-1 rounded-2xl px-2 py-2.5 text-[0.65rem] font-medium text-bone/50 transition',
                isActive && 'bg-ember-500/15 text-ember-200',
              )
            }
          >
            <route.icon size={18} />
            <span className="hidden sm:block">{route.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
