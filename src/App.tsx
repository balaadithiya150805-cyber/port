import { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Timeline } from './components/sections/Timeline';
import { Certifications } from './components/sections/Certifications';
import { GithubStats } from './components/sections/GithubStats';
import { Contact } from './components/sections/Contact';
import { Particles } from './components/ui/Particles';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { CommandPalette } from './components/ui/CommandPalette';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <div className="site-shell relative min-h-screen text-accent dark:text-white/90 overflow-x-hidden font-sans antialiased transition-colors duration-500">
        {/* Scroll Progress Indicator */}
        <ScrollProgress />

        {/* Subtle Particle Network */}
        <Particles />

        {/* Subtle grain overlay for refined texture */}
        <div className="grain-overlay" />
        
        {/* Core Layout Navigation */}
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />

        {/* Quick Command Palette */}
        <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Timeline />
          <Certifications />
          <GithubStats />
          <Contact />
        </main>

        {/* Site Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
