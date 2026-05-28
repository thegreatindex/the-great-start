import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { analyticsSeries, exercises, workouts } from '../data/mockData';
import { WorkoutCard } from '../components/fitness/WorkoutCard';
import { ChartCard } from '../components/ui/ChartCard';
import { GlassCard } from '../components/ui/GlassCard';
import { SectionHeader } from '../components/ui/SectionHeader';

export function GymPage() {
  return (
    <div className="space-y-7">
      <SectionHeader eyebrow="Training system" title="Gym command center" description="Workout history, progressive overload, muscle volume, and exercise management." />
      <div className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
        <ChartCard title="Weekly volume" description="Total training load by day.">
          <BarChart data={analyticsSeries}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(248,244,237,0.45)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(248,244,237,0.35)" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
            <Bar dataKey="volume" fill="#f97316" radius={[12, 12, 4, 4]} />
          </BarChart>
        </ChartCard>
        <GlassCard>
          <h3 className="font-semibold text-bone">Exercise library</h3>
          <div className="mt-5 space-y-3">
            {exercises.map((exercise) => (
              <div key={exercise.id} className="rounded-3xl border border-white/10 bg-white/[0.035] p-4">
                <p className="font-medium text-bone">{exercise.name}</p>
                <p className="mt-1 text-sm text-bone/45">{exercise.muscleGroup} · {exercise.equipment}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {workouts.map((workout) => <WorkoutCard key={workout.id} workout={workout} />)}
      </div>
    </div>
  );
}
