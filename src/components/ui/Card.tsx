import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'relative rounded-2xl overflow-hidden p-6 transition-colors duration-200',
        'bg-white dark:bg-zinc-900/75 border border-accent/[0.08] dark:border-zinc-800 hover:border-secondary/35 dark:hover:border-secondary/30 shadow-xs dark:shadow-none',
        className
      )}
    >
      {children}
    </div>
  );
}
