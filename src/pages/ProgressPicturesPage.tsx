import { progressPictures } from '../data/mockData';
import { announceMockAction } from '../lib/mockActions';
import { GlassCard } from '../components/ui/GlassCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export function ProgressPicturesPage() {
  return (
    <div className="space-y-7">
      <SectionHeader
        eyebrow="Visual timeline"
        title="Progress pictures"
        description="Apple Photos-inspired physique timeline with comparison-ready metadata."
        action={<Button onClick={() => announceMockAction({ title: 'Upload staged', detail: 'Photo upload is represented locally until Supabase Storage is connected.' })}>Upload photo</Button>}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {progressPictures.map((photo) => (
          <GlassCard key={photo.id} className="min-h-96">
            <div className={`mb-5 h-64 rounded-[1.5rem] border border-white/10 bg-gradient-to-br ${photo.gradient}`} />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-bone">{photo.date}</h3>
                <p className="mt-1 text-sm text-bone/45">{photo.notes}</p>
              </div>
              <span className="rounded-full bg-ember-500/10 px-3 py-1 text-xs text-ember-200">{photo.bodyWeightKg} kg</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {photo.tags.map((tag) => <span key={tag} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-bone/50">#{tag}</span>)}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
