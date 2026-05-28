import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { formatNumber } from '../../lib/formatters';

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  maximumFractionDigits?: number;
  className?: string;
}

export function AnimatedNumber({ value, suffix = '', maximumFractionDigits = 0, className }: AnimatedNumberProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${formatNumber(latest, maximumFractionDigits)}${suffix}`);

  useEffect(() => {
    const controls = animate(count, value, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [count, value]);

  return <motion.span className={className}>{rounded}</motion.span>;
}
