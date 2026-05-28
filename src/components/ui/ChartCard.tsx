import { ResponsiveContainer } from 'recharts';
import { GlassCard } from './GlassCard';

interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactElement;
  className?: string;
}

export function ChartCard({ title, description, children, className }: ChartCardProps) {
  return (
    <GlassCard className={className}>
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-bone">{title}</h3>
        {description ? <p className="mt-1 text-sm text-bone/50">{description}</p> : null}
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
