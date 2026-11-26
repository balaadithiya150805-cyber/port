import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scroller } from 'react-scroll';
import { FaSearch, FaTerminal, FaSun, FaMoon, FaFileDownload, FaEnvelope, FaTimes, FaGithub, FaLinkedin, FaCheck } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const navigateTo = (target: string) => {
    scroller.scrollTo(target, {
      duration: 500,
      smooth: true,
      offset: -70
    });
    onClose();
    setQuery('');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('balaadithiya150805@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const actions = [
    { id: 'hero', label: 'Go to Home', category: 'Navigation', action: () => navigateTo('hero') },
    { id: 'about', label: 'Go to About & Career Focus', category: 'Navigation', action: () => navigateTo('about') },
    { id: 'education', label: 'Go to Education & Training', category: 'Navigation', action: () => navigateTo('education') },
    { id: 'skills', label: 'Go to Technical Skills', category: 'Navigation', action: () => navigateTo('skills') },
    { id: 'projects', label: 'Go to Featured Projects', category: 'Navigation', action: () => navigateTo('projects') },
    { id: 'timeline', label: 'Go to Timeline Roadmap', category: 'Navigation', action: () => navigateTo('timeline') },
    { id: 'certifications', label: 'Go to Certifications', category: 'Navigation', action: () => navigateTo('certifications') },
    { id: 'github', label: 'Go to GitHub Statistics', category: 'Navigation', action: () => navigateTo('github-stats') },
    { id: 'contact', label: 'Go to Contact Form', category: 'Navigation', action: () => navigateTo('contact') },
    {
      id: 'theme',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
      category: 'Preferences',
      icon: theme === 'dark' ? <FaSun /> : <FaMoon />,
      action: () => { toggleTheme(); onClose(); }
    },
    {
      id: 'email',
      label: copied ? 'Copied: balaadithiya150805@gmail.com' : 'Copy Email Address',
      category: 'Quick Action',
      icon: copied ? <FaCheck className="text-emerald-500" /> : <FaEnvelope />,
      action: copyEmail
    },
    {
      id: 'cv',
      label: 'Download Resume (PDF)',
      category: 'Quick Action',
      icon: <FaFileDownload />,
      action: () => {
        const link = document.createElement('a');
        link.href = '/assets/Bala_Adithiya_Resume.pdf';
        link.download = 'Bala_Adithiya_Resume.pdf';
        link.click();
        onClose();
      }
    },
    {
      id: 'github-ext',
      label: 'Open GitHub Profile',
      category: 'External',
      icon: <FaGithub />,
      action: () => { window.open('https://github.com/balaadithiya150805-cyber', '_blank'); onClose(); }
    },
    {
      id: 'linkedin-ext',
      label: 'Open LinkedIn Profile',
      category: 'External',
      icon: <FaLinkedin />,
      action: () => { window.open('https://www.linkedin.com/in/bala-adithiya-7492823a2', '_blank'); onClose(); }
    }
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-accent/40 dark:bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#13131f] border border-accent/10 dark:border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-accent/[0.06] dark:border-white/[0.06]">
              <FaSearch className="text-secondary text-sm shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-accent dark:text-white placeholder:text-accent/30 dark:placeholder:text-white/30 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="text-accent/40 dark:text-white/40 hover:text-accent dark:hover:text-white p-1 cursor-pointer"
                aria-label="Close command palette"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-accent/40 dark:text-white/40">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm text-accent/80 dark:text-white/80 hover:bg-secondary/10 hover:text-accent dark:hover:text-white transition-colors cursor-pointer group"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-secondary/70 group-hover:text-secondary text-xs">
                        {item.icon || <FaTerminal />}
                      </span>
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-accent/30 dark:text-white/25 font-mono">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-accent/[0.06] dark:border-white/[0.06] bg-accent/[0.02] dark:bg-white/[0.02] flex items-center justify-between text-[10px] text-accent/35 dark:text-white/30 font-mono">
              <span>Quick Navigator</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

