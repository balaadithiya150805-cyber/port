import { motion } from 'framer-motion';

interface CircularChartProps {
  percentage: number;
  label: string;
  size?: number;
  strokeWidth?: number;
  color?: 'gold' | 'dark';
}

export function CircularChart({
  percentage,
  label,
  size = 110,
  strokeWidth = 7,
  color = 'gold'
}: CircularChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const gradientId = `circ-gradient-${color}-${label.replace(/\s+/g, '-').toLowerCase()}`;

  const colors = {
    gold: {
      from: '#c8a97e',
      to: '#a88b5e',
    },
    dark: {
      from: '#3d3d5c',
      to: '#1a1a2e',
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors[color].from} />
              <stop offset="100%" stopColor={colors[color].to} />
            </linearGradient>
          </defs>

          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-accent/[0.06] dark:stroke-white/[0.06]"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {/* Foreground progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={`url(#${gradientId})`}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.1 }}
            strokeLinecap="round"
          />
        </svg>

        {/* Percentage label in the center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-accent dark:text-white leading-none">{percentage}%</span>
        </div>
      </div>

      <span className="mt-3 text-xs font-semibold text-accent/60 dark:text-white/60 tracking-wide">{label}</span>
    </div>
  );
}
