import { Outlet } from 'react-router-dom';
import { ToastViewport } from '../ui/ToastViewport';
import { MobileNav } from './MobileNav';
import { Sidebar } from './Sidebar';

export function AppShell() {
  return (
    <div className="noise-overlay min-h-screen">
      <div className="pointer-events-none fixed left-1/2 top-[-12rem] z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-ember-500/20 blur-[120px]" />
      <Sidebar />
      <main className="relative z-10 px-4 pb-28 pt-5 sm:px-6 lg:ml-72 lg:px-8 lg:pb-10">
        <div className="mx-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
      <MobileNav />
      <ToastViewport />
    </div>
  );
}
