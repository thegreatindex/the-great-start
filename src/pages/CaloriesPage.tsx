import { Pie, PieChart, Cell, Tooltip, Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { analyticsSeries, nutritionToday } from '../data/mockData';
import { MealCard } from '../components/nutrition/MealCard';
import { ChartCard } from '../components/ui/ChartCard';
import { GlassCard } from '../components/ui/GlassCard';
import { ProgressRing } from '../components/ui/ProgressRing';
import { SectionHeader } from '../components/ui/SectionHeader';

export function CaloriesPage() {
  const macroData = [
    { name: 'Protein', value: nutritionToday.proteinConsumed, color: '#f97316' },
    { name: 'Carbs', value: nutritionToday.carbsConsumed, color: '#fdba74' },
    { name: 'Fats', value: nutritionToday.fatsConsumed, color: '#fef3c7' },
  ];

  return (
    <div className="space-y-7">
      <SectionHeader eyebrow="Nutrition system" title="Calories and macros" description="Track calories, protein, carbs, fats, hydration, and reusable meals." />
      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-1">
          <ProgressRing label="Calories" value={nutritionToday.caloriesConsumed} target={nutritionToday.calorieTarget} unit="kcal" accent="#f97316" size={180} />
        </GlassCard>
        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold text-bone">Macro completion</h3>
          <div className="mt-5 grid gap-5 md:grid-cols-[220px_1fr]">
            <div className="h-56">
              <PieChart width={220} height={220}>
                <Pie data={macroData} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={4}>
                  {macroData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
              </PieChart>
            </div>
            <div className="space-y-3">
              {macroData.map((macro) => (
                <div key={macro.name} className="rounded-3xl border border-white/10 bg-white/[0.035] p-4">
                  <div className="flex justify-between text-sm"><span className="text-bone">{macro.name}</span><span className="text-bone/55">{macro.value}g</span></div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <GlassCard>
          <h3 className="font-semibold text-bone">Meal history</h3>
          <div className="mt-5 space-y-3">
            {nutritionToday.meals.map((meal) => <MealCard key={meal.id} meal={meal} />)}
          </div>
        </GlassCard>
        <ChartCard title="Calorie consistency" description="Daily intake against the operating target.">
          <LineChart data={analyticsSeries}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(248,244,237,0.45)" tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(248,244,237,0.35)" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#090909', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18 }} />
            <Line type="monotone" dataKey="calories" stroke="#f97316" strokeWidth={3} dot={false} />
          </LineChart>
        </ChartCard>
      </div>
    </div>
  );
}
