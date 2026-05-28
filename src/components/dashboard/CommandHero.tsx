import { motion } from 'framer-motion';
import { CalendarDays, Zap } from 'lucide-react';
import { userProfile } from '../../data/mockData';
import { announceMockAction } from '../../lib/mockActions';
import { Button } from '../ui/Button';
import { AnimatedNumber } from '../ui/AnimatedNumber';

export function CommandHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-cinematic-radial p-6 shadow-glass sm:p-8"
    >
      <div className="absolute right-8 top-8 h-40 w-40 rounded-full bg-ember-500/20 blur-3xl" />
      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-ember-400/20 bg-ember-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-ember-200">
            <Zap size={14} /> System online
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-bone sm:text-6xl">
            Build the body. Run the day. Control the system.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-bone/56">
            Welcome back, {userProfile.name}. Your nutrition, training, goals, and progress signals are converging cleanly today.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={() => announceMockAction({ title: 'Focus block started', detail: 'A 50-minute deep work session is now active in the local MVP layer.' })}>Start focus block</Button>
            <Button variant="ghost" onClick={() => announceMockAction({ title: 'Today reviewed', detail: 'Dashboard telemetry refreshed from typed mock data.' })}>Review today</Button>
          </div>
        </div>
        <div className="grid min-w-64 grid-cols-2 gap-3">
          <div className="rounded-3xl border border-white/10 bg-black/25 p-4 backdrop-blur-xl">
            <CalendarDays className="mb-6 text-ember-300" size={22} />
            <p className="text-3xl font-semibold text-bone"><AnimatedNumber value={userProfile.streakDays} /></p>
            <p className="text-sm text-bone/45">day streak</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/25 p-4 backdrop-blur-xl">
            <p className="mb-6 text-xs uppercase tracking-[0.28em] text-bone/45">Weight</p>
            <p className="text-3xl font-semibold text-bone"><AnimatedNumber value={userProfile.bodyWeightKg} maximumFractionDigits={1} /></p>
            <p className="text-sm text-bone/45">kg now</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
