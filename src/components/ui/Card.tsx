import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}

export function Card({ children, className, tilt = true }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    setSpotlight({ x: relX, y: relY, opacity: 1 });

    if (!tilt) return;
    const normalizedX = relX / rect.width - 0.5;
    const normalizedY = relY / rect.height - 0.5;

    x.set(normalizedX);
    y.set(normalizedY);
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: tilt ? rotateX : 0,
        rotateY: tilt ? rotateY : 0,
        transformStyle: 'preserve-3d',
        perspective: 1000
      }}
      className={cn(
        'relative rounded-2xl overflow-hidden p-6 transition-all duration-300',
        'bg-white dark:bg-[#13131f] border border-accent/[0.06] dark:border-white/[0.06] shadow-sm hover:shadow-md dark:shadow-none',
        className
      )}
    >
      {/* Subtle interactive spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(200, 169, 126, 0.09), transparent 70%)`
        }}
      />
      <div style={{ transform: 'translateZ(8px)' }} className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
