import type { Meal } from '../../types/domain';

interface MealCardProps {
  meal: Meal;
}

export function MealCard({ meal }: MealCardProps) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.035] p-4">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-bone">{meal.name}</h4>
          <p className="mt-1 text-sm text-bone/45">{meal.time}</p>
        </div>
        <span className="rounded-full bg-ember-500/10 px-3 py-1 text-xs text-ember-200">{meal.calories} kcal</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm text-bone/55">
        <span>{meal.protein}g protein</span>
        <span>{meal.carbs}g carbs</span>
        <span>{meal.fats}g fats</span>
      </div>
    </article>
  );
}
