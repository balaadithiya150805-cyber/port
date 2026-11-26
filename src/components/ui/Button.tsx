import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, variant = 'primary', size = 'md', icon, iconPosition = 'right', ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-secondary/30 cursor-pointer disabled:opacity-50 disabled:pointer-events-none tracking-wide';

    const variantClasses = {
      primary: 'bg-accent hover:bg-accent-dark dark:bg-secondary dark:hover:bg-secondary-dark text-white dark:text-accent shadow-sm hover:shadow-lg',
      secondary: 'bg-secondary hover:bg-secondary-dark text-white shadow-sm hover:shadow-lg',
      outline: 'border border-accent/15 dark:border-white/10 hover:border-secondary/50 text-accent/80 dark:text-white/80 bg-transparent hover:bg-secondary/5',
      text: 'text-accent/70 dark:text-white/70 hover:text-secondary bg-transparent p-0'
    };

    const sizeClasses = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-6 py-2.5 text-sm',
      lg: 'px-8 py-3.5 text-base'
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...(props as any)}
      >
        {icon && iconPosition === 'left' && <span className="mr-2.5 flex items-center">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="ml-2.5 flex items-center">{icon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
