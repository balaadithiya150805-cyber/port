import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [consoleTexts, setConsoleTexts] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);

  const bootLogs = [
    "Initializing portfolio...",
    "Loading React 19 modules...",
    "Compiling Tailwind CSS v4...",
    "Connecting AWS cloud services...",
    "Loading ML pipeline models...",
    "Fetching GitHub metadata...",
    "Applying professional theme...",
    "Final verification complete.",
    "Ready."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const currentLineIndex = Math.min(
      Math.floor((progress / 100) * bootLogs.length),
      bootLogs.length - 1
    );
    
    setConsoleTexts((prev) => {
      const activeLine = bootLogs[currentLineIndex];
      if (prev.includes(activeLine)) return prev;
      return [...prev, activeLine].slice(-4);
    });

    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsDone(true);
        const exitTimeout = setTimeout(() => {
          onComplete();
        }, 600);
        return () => clearTimeout(exitTimeout);
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] bg-[#0d0d14] flex flex-col justify-center items-center select-none px-6"
        >
          <div className="w-full max-w-md p-8 rounded-2xl bg-[#13131f] border border-white/[0.06] flex flex-col relative overflow-hidden">
            {/* Header bar */}
            <div className="flex items-center space-x-2 border-b border-white/[0.06] pb-4 mb-5">
              <div className="w-2.5 h-2.5 rounded-full bg-secondary/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-secondary/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-secondary/20" />
              <span className="text-[10px] text-white/25 ml-2 tracking-wider font-mono">portfolio.init</span>
            </div>

            {/* Console Logs */}
            <div className="h-32 text-xs text-white/60 space-y-1.5 overflow-hidden flex flex-col justify-end font-mono">
              {consoleTexts.map((text, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${idx === consoleTexts.length - 1 ? 'text-secondary' : 'text-white/25'}`}
                >
                  <span className="text-white/15 select-none mr-2">&gt;</span> {text}
                </motion.div>
              ))}
            </div>

            {/* Loading Bar */}
            <div className="mt-6">
              <div className="flex justify-between items-center text-[10px] text-white/35 mb-2 tracking-[0.2em] font-mono">
                <span>LOADING</span>
                <span className="text-secondary font-semibold">{progress}%</span>
              </div>
              <div className="h-1 w-full bg-white/[0.04] rounded-full overflow-hidden relative">
                <motion.div 
                  className="h-full bg-gradient-to-r from-secondary-dark to-secondary rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
