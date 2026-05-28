import { Line, LineChart, CartesianGrid, Tooltip, XAxis, YAxis, Area, AreaChart } from 'recharts';
import { analyticsSeries, dashboardMetrics, goals, nutritionToday, progressPictures, ringMetrics, workouts } from '../data/mockData';
import { ActivityTimeline } from '../components/dashboard/ActivityTimeline';
import { CommandHero } from '../components/dashboard/CommandHero';
import { QuickActions } from '../components/dashboard/QuickActions';
import { GoalCard } from '../components/goals/GoalCard';
import { WorkoutCard } from '../components/fitness/WorkoutCard';
import { ChartCard } from '../components/ui/ChartCard';
import { GlassCard } from '../components/ui/GlassCard';
import { MetricCard } from '../components/ui/MetricCard';
import { ProgressRing } from '../components/ui/ProgressRing';
import { SectionHeader } from '../components/ui/SectionHeader';

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <CommandHero />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric, index) => <MetricCard key={metric.id} {...metric} delay={index * 0.06} />)}
      </div>

      <section>
        <SectionHeader eyebrow="Daily telemetry" title="Live progress rings" description="Calories, protein, water, goals, and workout completion in one cinematic control surface." />
        <GlassCard>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {ringMetrics.map((metric) => <ProgressRing key={metric.id} {...metric} />)}
          </div>
        </GlassCard>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Weekly operating rhythm" description="Training volume and calorie adherence moving together.">
          <AreaChart data={analyticsSeries}>
            <defs>
              <linearGradient id="volume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.42}/>
                <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(248,244,237,0.45)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(248,244,237,0.35)" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
            <Area type="monotone" dataKey="volume" stroke="#f97316" fill="url(#volume)" strokeWidth={3} />
          </AreaChart>
        </ChartCard>
        <QuickActions />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <GlassCard className="xl:col-span-1">
          <h3 className="font-semibold text-bone">Today's Goals</h3>
          <div className="mt-5 space-y-3">
            {goals.filter((goal) => goal.status !== 'completed').slice(0, 3).map((goal) => <GoalCard key={goal.id} goal={goal} />)}
          </div>
        </GlassCard>
        <GlassCard>
          <h3 className="font-semibold text-bone">Workout Summary</h3>
          <div className="mt-5 space-y-3">
            {workouts.slice(0, 2).map((workout) => <WorkoutCard key={workout.id} workout={workout} />)}
          </div>
        </GlassCard>
        <ActivityTimeline />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="Macro adherence" description={`${nutritionToday.proteinConsumed}g protein logged today.`}>
          <LineChart data={analyticsSeries}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(248,244,237,0.45)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(248,244,237,0.35)" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
            <Line type="monotone" dataKey="protein" stroke="#fdba74" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="calories" stroke="#f8f4ed" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartCard>
        <GlassCard>
          <h3 className="font-semibold text-bone">Progress photos</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {progressPictures.map((photo) => (
              <div key={photo.id} className={`min-h-48 rounded-[1.5rem] border border-white/10 bg-gradient-to-br ${photo.gradient} p-4`}>
                <p className="text-sm font-semibold text-bone">{photo.date}</p>
                <p className="mt-1 text-xs text-bone/50">{photo.bodyWeightKg} kg · {photo.phase}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
