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
  size = 104,
  strokeWidth = 6,
  color = 'gold'
}: CircularChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const strokeColor = color === 'gold' ? '#b08d57' : '#52525b';

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-accent/[0.07] dark:stroke-zinc-800"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {/* Progress arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>

        {/* Center percentage */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold font-mono text-accent dark:text-zinc-100 leading-none">
            {percentage}%
          </span>
        </div>
      </div>

      <span className="mt-3 text-xs font-medium text-accent/70 dark:text-zinc-300 tracking-wide text-center">
        {label}
      </span>
    </div>
  );
}
