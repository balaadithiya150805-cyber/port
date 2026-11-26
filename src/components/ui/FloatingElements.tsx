import { motion } from 'framer-motion';

export function FloatingElements() {
  const elements = [
    { label: '< />', top: '15%', left: '10%', size: 'text-xl md:text-2xl', delay: 0 },
    { label: '{ }', top: '25%', left: '80%', size: 'text-2xl md:text-3xl', delay: 2 },
    { label: 'AWS', top: '75%', left: '12%', size: 'text-base md:text-lg', delay: 1 },
    { label: 'FastAPI', top: '65%', left: '82%', size: 'text-base md:text-lg', delay: 3 },
    { label: 'Py', top: '48%', left: '88%', size: 'text-lg md:text-xl', delay: 4 },
    { label: 'React', top: '12%', left: '55%', size: 'text-lg md:text-xl', delay: 1.5 },
    { label: 'ML', top: '82%', left: '48%', size: 'text-base md:text-lg', delay: 2.5 },
    { label: 'JSON', top: '38%', left: '8%', size: 'text-sm md:text-base', delay: 5 }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 0.05 }}
          animate={{
            y: [-15, 15, -15],
            x: [-8, 8, -8],
            rotate: [0, 8, -8, 0],
            opacity: [0.04, 0.12, 0.04]
          }}
          transition={{
            duration: 10 + (i % 3) * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: el.delay
          }}
          className={`absolute font-mono font-bold select-none text-accent/8 dark:text-white/[0.04] ${el.size}`}
          style={{ top: el.top, left: el.left }}
        >
          {el.label}
        </motion.div>
      ))}
    </div>
  );
}
