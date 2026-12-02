import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaEnvelope, FaSun, FaMoon, FaSearch } from 'react-icons/fa';
import { cn } from '../../utils/cn';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  onOpenPalette?: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: 'Home', target: 'hero' },
    { label: 'About', target: 'about' },
    { label: 'Education', target: 'education' },
    { label: 'Skills', target: 'skills' },
    { label: 'Projects', target: 'projects' },
    { label: 'Timeline', target: 'timeline' },
    { label: 'GitHub', target: 'github-stats' },
    { label: 'Contact', target: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12',
          isScrolled
            ? 'bg-white/85 dark:bg-[#0d0d14]/90 backdrop-blur-xl border-b border-accent/[0.05] dark:border-white/[0.05] py-3 shadow-sm dark:shadow-none'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo / Branding */}
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="cursor-pointer font-bold text-xl md:text-2xl flex items-center gap-3 group"
          >
            <span className="w-10 h-10 rounded-xl bg-accent dark:bg-secondary flex items-center justify-center text-white dark:text-accent font-bold text-sm group-hover:scale-105 transition-transform duration-300 tracking-wider">
              BA
            </span>
            <span className="text-accent dark:text-white hover:text-secondary transition-colors duration-300 tracking-wide hidden sm:inline-block">
              Bala <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light text-[1.12em]">Adithiya</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 bg-accent/[0.03] dark:bg-white/[0.03] py-1.5 px-2 rounded-full border border-accent/[0.05] dark:border-white/[0.05] backdrop-blur-sm">
            {navItems.map((item) => (
              <Link
                key={item.target}
                to={item.target}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                activeClass="text-secondary font-semibold bg-secondary/8 dark:bg-secondary/10 border-secondary/15"
                className="cursor-pointer text-[13px] text-accent/60 dark:text-white/60 hover:text-accent dark:hover:text-white hover:bg-accent/[0.03] dark:hover:bg-white/[0.04] px-4 py-2 rounded-full transition-all duration-200 border border-transparent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Section: Socials + Theme Toggle */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="https://github.com/balaadithiya150805-cyber"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/40 dark:text-white/40 hover:text-secondary text-lg transition-colors duration-300"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/bala-adithiya-7492823a2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/40 dark:text-white/40 hover:text-secondary text-lg transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:balaadithiya150805@gmail.com"
              className="text-accent/40 dark:text-white/40 hover:text-secondary text-lg transition-colors duration-300"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

            <div className="w-px h-5 bg-accent/8 dark:bg-white/8 mx-1" />

            {/* Command Palette Trigger */}
            {onOpenPalette && (
              <button
                onClick={onOpenPalette}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-accent/8 dark:border-white/8 bg-accent/[0.02] dark:bg-white/[0.03] text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 transition-all duration-300 cursor-pointer text-xs"
                aria-label="Quick Command Palette"
                title="Quick Command Palette (Ctrl+K)"
              >
                <FaSearch className="text-[11px]" />
                <span className="font-mono text-[10px] opacity-70">⌘K</span>
              </button>
            )}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl border border-accent/8 dark:border-white/8 bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 transition-all duration-300 cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FaSun className="text-sm" /> : <FaMoon className="text-sm" />}
            </button>
          </div>

          {/* Mobile: Search + Theme Toggle + Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            {onOpenPalette && (
              <button
                onClick={onOpenPalette}
                className="w-9 h-9 rounded-xl border border-accent/8 dark:border-white/8 bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary transition-colors cursor-pointer"
                aria-label="Quick Command Palette"
              >
                <FaSearch className="text-sm" />
              </button>
            )}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl border border-accent/8 dark:border-white/8 bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FaSun className="text-sm" /> : <FaMoon className="text-sm" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-accent/70 dark:text-white hover:text-secondary text-xl focus:outline-none p-2 rounded-xl border border-accent/8 dark:border-white/[0.05] bg-accent/[0.02] dark:bg-white/[0.03] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-accent/30 dark:bg-black/50 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-[280px] bg-white dark:bg-[#0d0d14] border-l border-accent/[0.05] dark:border-white/[0.05] p-6 pt-24 flex flex-col justify-between"
            >
              {/* Menu Links */}
              <div className="flex flex-col space-y-3">
                {navItems.map((item) => (
                  <Link
                    key={item.target}
                    to={item.target}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    onClick={() => setMobileMenuOpen(false)}
                    activeClass="text-secondary border-l-2 border-secondary pl-3"
                    className="cursor-pointer text-base text-accent/70 dark:text-white/70 hover:text-accent dark:hover:text-white transition-all py-2.5 font-medium tracking-wide"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Mobile Socials Footer */}
              <div>
                <p className="text-[10px] text-accent/25 dark:text-white/20 mb-4 uppercase tracking-[0.2em] font-semibold">Let's connect</p>
                <div className="flex space-x-5 mb-6">
                  <a href="https://github.com/balaadithiya150805-cyber" target="_blank" rel="noopener noreferrer" className="text-accent/40 dark:text-white/40 hover:text-secondary text-xl transition-colors" aria-label="GitHub"><FaGithub /></a>
                  <a href="https://www.linkedin.com/in/bala-adithiya-7492823a2" target="_blank" rel="noopener noreferrer" className="text-accent/40 dark:text-white/40 hover:text-secondary text-xl transition-colors" aria-label="LinkedIn"><FaLinkedin /></a>
                  <a href="mailto:balaadithiya150805@gmail.com" className="text-accent/40 dark:text-white/40 hover:text-secondary text-xl transition-colors" aria-label="Email"><FaEnvelope /></a>
                </div>
                <div className="text-[10px] text-accent/20 dark:text-white/15 tracking-wider">
                  © 2026 Bala Adithiya
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
