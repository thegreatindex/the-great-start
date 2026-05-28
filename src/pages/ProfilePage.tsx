import { userProfile, bodyMetrics } from '../data/mockData';
import { GlassCard } from '../components/ui/GlassCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { StatusBadge } from '../components/ui/StatusBadge';

export function ProfilePage() {
  const latest = bodyMetrics.at(-1)!;

  return (
    <div className="space-y-7">
      <SectionHeader eyebrow="Identity" title="Profile" description="Personal stats, targets, and operating profile." />
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <GlassCard>
          <div className="grid h-24 w-24 place-items-center rounded-[2rem] bg-ember-500 text-3xl font-black text-black shadow-glow">{userProfile.avatarInitials}</div>
          <h2 className="mt-6 text-3xl font-semibold text-bone">{userProfile.name}</h2>
          <p className="text-bone/45">{userProfile.handle}</p>
          <div className="mt-5"><StatusBadge kind="active">{userProfile.level}</StatusBadge></div>
        </GlassCard>
        <GlassCard>
          <h3 className="font-semibold text-bone">Fitness profile</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[['Current weight', `${latest.weightKg} kg`], ['Goal weight', `${userProfile.goalWeightKg} kg`], ['Body fat', `${latest.bodyFatPercent}%`], ['Waist', `${latest.waistCm} cm`], ['Calories', `${userProfile.calorieTarget} kcal`], ['Protein', `${userProfile.proteinTarget}g`]].map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.035] p-4">
                <p className="text-sm text-bone/45">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-bone">{value}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
