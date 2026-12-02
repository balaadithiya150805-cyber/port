import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from 'react-icons/fa';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
        {/* Left Intro Text Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-mono uppercase tracking-[0.22em] text-secondary dark:text-secondary-light mb-4"
          >
            Portfolio · Computer Science &amp; Cloud
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-accent dark:text-white mb-4 leading-[1.08]"
          >
            Bala{' '}
            <span className="font-display italic font-normal text-[1.08em] text-secondary-dark dark:text-secondary-light">
              Adithiya
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg md:text-xl text-accent/75 dark:text-zinc-300 font-medium mb-6 tracking-wide"
          >
            L1 Cloud Engineer <span className="text-secondary mx-1.5">·</span> AWS <span className="text-secondary mx-1.5">·</span> Python <span className="text-secondary mx-1.5">·</span> Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-sm sm:text-base text-accent/65 dark:text-zinc-400 max-w-xl mb-9 leading-relaxed"
          >
            Computer Science Engineering student and certified L1 Cloud Engineer with hands-on experience in AWS cloud infrastructure, Python backend systems, machine learning workflows, and full-stack web applications.
          </motion.p>

          {/* Action Button CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-9 w-full sm:w-auto"
          >
            <Link to="contact" smooth={true} duration={500} offset={-70} className="w-full sm:w-auto">
              <Button variant="primary" size="md" className="w-full sm:w-auto">
                Get in Touch
              </Button>
            </Link>
            <Link to="projects" smooth={true} duration={500} offset={-70} className="w-[calc(50%-6px)] sm:w-auto">
              <Button variant="outline" size="md" className="w-full sm:w-auto">
                View Projects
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

          {/* Socials Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center gap-4"
          >
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent/45 dark:text-zinc-500">
              Links
            </span>
            <div className="w-6 h-px bg-accent/15 dark:bg-zinc-700" />
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/balaadithiya150805-cyber"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-accent/10 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex items-center justify-center text-accent/65 dark:text-zinc-400 hover:text-secondary hover:border-secondary/40 transition-colors duration-200"
                aria-label="GitHub"
              >
                <FaGithub className="text-base" />
              </a>
              <a
                href="https://www.linkedin.com/in/bala-adithiya-7492823a2"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-accent/10 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex items-center justify-center text-accent/65 dark:text-zinc-400 hover:text-secondary hover:border-secondary/40 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-base" />
              </a>
              <a
                href="mailto:balaadithiya150805@gmail.com"
                className="w-10 h-10 rounded-lg border border-accent/10 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex items-center justify-center text-accent/65 dark:text-zinc-400 hover:text-secondary hover:border-secondary/40 transition-colors duration-200"
                aria-label="Email"
              >
                <FaEnvelope className="text-base" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Framed Portrait Template */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="w-64 sm:w-72 md:w-80"
          >
            <div className="rounded-2xl bg-white dark:bg-zinc-900/90 border border-accent/10 dark:border-zinc-800 p-3 shadow-sm">
              <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-warm dark:bg-zinc-800 border border-accent/5 dark:border-zinc-800">
                <img
                  src="/assets/profile.jpg"
                  alt="Bala Adithiya"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-accent dark:text-zinc-100 leading-tight">
                    Bala Adithiya
                  </p>
                  <p className="text-[11px] text-accent/55 dark:text-zinc-400 mt-0.5">
                    B.E CSE · AWS L1 Certified
                  </p>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-secondary-dark dark:text-secondary-light border border-secondary/25 bg-secondary/5 px-2 py-0.5 rounded">
                  India
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
