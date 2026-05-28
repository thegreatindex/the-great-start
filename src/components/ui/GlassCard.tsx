import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function GlassCard({ children, className, delay = 0 }: GlassCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, borderColor: 'rgba(249, 115, 22, 0.28)' }}
      className={cn(
        'relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-glass-gradient p-5 shadow-glass backdrop-blur-2xl',
        'before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent',
        'after:pointer-events-none after:absolute after:-right-16 after:-top-16 after:h-44 after:w-44 after:rounded-full after:bg-ember-500/10 after:blur-3xl',
        className,
      )}
    >
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
}
