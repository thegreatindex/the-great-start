import { Bell, Database, Moon, Ruler, Shield } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { SectionHeader } from '../components/ui/SectionHeader';

const settings = [
  { icon: Moon, title: 'Theme', value: 'Cinematic dark' },
  { icon: Ruler, title: 'Units', value: 'Metric' },
  { icon: Bell, title: 'Notifications', value: 'Focus-safe reminders' },
  { icon: Database, title: 'Data layer', value: 'Local MVP · Supabase-ready' },
  { icon: Shield, title: 'Privacy', value: 'Private by default' },
];

export function SettingsPage() {
  return (
    <div className="space-y-7">
      <SectionHeader eyebrow="Control panel" title="Settings" description="Configure preferences, units, notifications, privacy, and future Supabase sync." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {settings.map((item) => (
          <GlassCard key={item.title}>
            <item.icon className="text-ember-300" size={24} />
            <h3 className="mt-5 font-semibold text-bone">{item.title}</h3>
            <p className="mt-2 text-sm text-bone/50">{item.value}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
