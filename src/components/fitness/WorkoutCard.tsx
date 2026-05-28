import type { Workout } from '../../types/domain';
import { formatVolume } from '../../lib/formatters';

interface WorkoutCardProps {
  workout: Workout;
}

export function WorkoutCard({ workout }: WorkoutCardProps) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.035] p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-semibold text-bone">{workout.name}</h4>
          <p className="mt-1 text-sm text-bone/45">{workout.date}</p>
        </div>
        <span className="rounded-full bg-ember-500/10 px-3 py-1 text-xs text-ember-200">{workout.durationMinutes} min</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
        <div><p className="text-bone/40">Volume</p><p className="font-semibold text-bone">{formatVolume(workout.totalVolumeKg)}</p></div>
        <div><p className="text-bone/40">Exercises</p><p className="font-semibold text-bone">{workout.completedExercises}</p></div>
        <div><p className="text-bone/40">Burn</p><p className="font-semibold text-bone">{workout.caloriesBurned}</p></div>
      </div>
    </article>
  );
}
