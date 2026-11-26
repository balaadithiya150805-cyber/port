import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface GlowProps {
  color?: 'gold' | 'dark' | 'warm';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  delay?: number;
  duration?: number;
}

export function Glow({
  color = 'gold',
  size = 'md',
  className,
  delay = 0,
  duration = 10
}: GlowProps) {
  const sizeClasses = {
    sm: 'w-48 h-48 blur-2xl',
    md: 'w-72 h-72 blur-3xl',
    lg: 'w-[450px] h-[450px] blur-[100px]',
    xl: 'w-[650px] h-[650px] blur-[150px]',
  };

  const colorClasses = {
    gold: 'bg-secondary/8',
    dark: 'bg-accent/8 dark:bg-secondary/5',
    warm: 'bg-warm/20 dark:bg-secondary/5',
  };

  return (
    <motion.div
      initial={{ x: 0, y: 0, scale: 0.9, opacity: 0.15 }}
      animate={{
        x: [0, 30, -20, 15, 0],
        y: [0, -40, 30, -15, 0],
        scale: [0.9, 1.05, 0.95, 1.02, 0.9],
        opacity: [0.15, 0.25, 0.18, 0.22, 0.15]
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay
      }}
      className={cn(
        'absolute rounded-full pointer-events-none mix-blend-soft-light filter',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
    />
  );
}
