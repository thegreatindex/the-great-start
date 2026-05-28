import { Area, AreaChart, CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { analyticsSeries, bodyMetrics } from '../data/mockData';
import { ChartCard } from '../components/ui/ChartCard';
import { SectionHeader } from '../components/ui/SectionHeader';

export function AnalyticsPage() {
  return (
    <div className="space-y-7">
      <SectionHeader eyebrow="Insight layer" title="Analytics" description="Calorie consistency, training volume, weight progression, and goal completion in one premium analytics surface." />
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Training volume progression" description="Weekly overload signal.">
          <AreaChart data={analyticsSeries}>
            <defs><linearGradient id="analyticsVolume" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f97316" stopOpacity={0.45}/><stop offset="95%" stopColor="#f97316" stopOpacity={0}/></linearGradient></defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(248,244,237,0.45)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(248,244,237,0.35)" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
            <Area type="monotone" dataKey="volume" stroke="#f97316" fill="url(#analyticsVolume)" strokeWidth={3} />
          </AreaChart>
        </ChartCard>
        <ChartCard title="Habit completion" description="Productivity consistency by day.">
          <LineChart data={analyticsSeries}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(248,244,237,0.45)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(248,244,237,0.35)" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
            <Line type="monotone" dataKey="goals" stroke="#fdba74" strokeWidth={3} dot={false} />
          </LineChart>
        </ChartCard>
        <ChartCard title="Weight progression" description="Bodyweight trend during current phase." className="xl:col-span-2">
          <LineChart data={bodyMetrics}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="date" stroke="rgba(248,244,237,0.45)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(248,244,237,0.35)" tickLine={false} axisLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
            <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
            <Line type="monotone" dataKey="weightKg" stroke="#f8f4ed" strokeWidth={3} dot={{ fill: '#f97316', r: 4 }} />
          </LineChart>
        </ChartCard>
      </div>
    </div>
  );
}
