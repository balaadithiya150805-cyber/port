import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload, FaChevronDown } from 'react-icons/fa';
import { Button } from '../ui/Button';

const HEADLINES = [
  "L1 Cloud Engineer",
  "Full Stack Developer",
  "Machine Learning Engineer"
];

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2200);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 35 : 70);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="text-secondary font-semibold">
      {words[index].substring(0, subIndex)}
      <span className="animate-pulse text-secondary font-bold ml-0.5 cursor-blink" />
    </span>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-14 sm:pb-16 px-4 sm:px-6 md:px-12 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center z-10 w-full">
        {/* Left Intro Text Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/20 bg-secondary/5 text-secondary text-xs font-semibold tracking-wider uppercase mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Open for Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-accent dark:text-white mb-5 leading-[1.1]"
          >
            Bala{' '}
            <span className="text-gradient font-semibold italic" style={{ fontFamily: 'var(--font-display)' }}>Adithiya</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-accent/60 dark:text-white/60 font-medium mb-6 h-9 flex items-center justify-center lg:justify-start"
          >
            <Typewriter words={HEADLINES} />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm sm:text-base md:text-lg text-accent/50 dark:text-white/45 max-w-xl mb-10 leading-relaxed"
          >
            Computer Science Engineering student with hands-on experience in AWS cloud services, Python, backend development, machine learning and full-stack applications. Building scalable infrastructure and intelligent solutions.
          </motion.p>

          {/* Action Button CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto"
          >
            <Link to="contact" smooth={true} duration={500} offset={-70} className="w-full sm:w-auto">
              <Button variant="primary" size="md" className="w-full sm:w-auto">
                Hire Me
              </Button>
            </Link>
            <Link to="projects" smooth={true} duration={500} offset={-70} className="w-[calc(50%-6px)] sm:w-auto">
              <Button variant="outline" size="md" className="w-full sm:w-auto">
                View Work
              </Button>
            </Link>
            <a
              href="/assets/Bala_Adithiya_Resume.pdf"
              download="Bala_Adithiya_Resume.pdf"
              className="w-[calc(50%-6px)] sm:w-auto"
            >
              <Button variant="outline" size="md" className="w-full sm:w-auto" icon={<FaFileDownload />} iconPosition="left">
                Resume
              </Button>
            </a>
          </motion.div>

          {/* Socials Connection */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-6"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent/30 dark:text-white/25 font-semibold">Connect</span>
            <div className="w-8 h-px bg-accent/10 dark:bg-white/10" />
            <div className="flex space-x-3">
              <a
                href="https://github.com/balaadithiya150805-cyber"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl border border-accent/8 dark:border-white/8 bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300"
                aria-label="GitHub"
              >
                <FaGithub className="text-lg" />
              </a>
              <a
                href="https://www.linkedin.com/in/bala-adithiya-7492823a2"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl border border-accent/8 dark:border-white/8 bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-lg" />
              </a>
              <a
                href="mailto:balaadithiya150805@gmail.com"
                className="w-11 h-11 rounded-xl border border-accent/8 dark:border-white/8 bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300"
                aria-label="Email"
              >
                <FaEnvelope className="text-lg" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Profile Photo Column */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative frames behind photo */}
            <div className="absolute -inset-2.5 sm:-inset-3 rounded-[1.75rem] sm:rounded-[2rem] border border-secondary/20 dark:border-secondary/15" />
            <div className="hidden sm:block absolute -inset-6 rounded-[2.5rem] border border-secondary/10 dark:border-secondary/5" />
            
            {/* Profile Photo */}
            <div className="relative w-56 sm:w-72 md:w-80 aspect-[3/4] rounded-3xl overflow-hidden profile-glow border-2 border-secondary/25 dark:border-secondary/20 bg-white dark:bg-[#13131f]">
              <img
                src="/assets/profile.jpg"
                alt="Bala Adithiya"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/15 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 right-0 sm:-right-4 bg-white dark:bg-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl border border-accent/8 dark:border-secondary/20 shadow-lg dark:shadow-none"
            >
              <span className="text-[11px] sm:text-xs font-bold text-accent dark:text-secondary tracking-wide">AWS Certified</span>
            </motion.div>

            {/* Floating badge left */}
            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute top-6 sm:top-8 -left-2 sm:-left-6 bg-white dark:bg-accent px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-accent/8 dark:border-secondary/20 shadow-lg dark:shadow-none"
            >
              <span className="text-[10px] font-semibold text-accent/70 dark:text-secondary/80 tracking-wide">B.E CSE</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Down Scroll Arrow Indicator */}
      <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-accent/25 dark:text-white/20">
        <span className="text-[9px] uppercase tracking-[0.25em] font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaChevronDown className="text-xs text-secondary/60" />
        </motion.div>
      </div>
    </section>
  );
}
