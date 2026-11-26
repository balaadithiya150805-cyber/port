import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaChevronUp } from 'react-icons/fa';
import { Magnetic } from '../ui/Magnetic';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-accent/[0.06] dark:border-white/[0.06] bg-white/70 dark:bg-[#0d0d14] pt-16 pb-8 px-6 md:px-12 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand/Summary column */}
          <div className="md:col-span-2">
            <Link to="hero" smooth={true} duration={500} className="cursor-pointer font-bold text-xl flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-lg bg-accent dark:bg-secondary flex items-center justify-center text-white dark:text-accent font-bold text-sm tracking-wider">
                BA
              </span>
              <span className="text-accent dark:text-white tracking-wide">
                Bala <span className="text-secondary font-extrabold">Adithiya</span>
              </span>
            </Link>
            <p className="text-accent/50 dark:text-white/45 text-sm max-w-sm mb-6 leading-relaxed">
              Computer Science Engineering student specializing in Cloud Architectures, Machine Learning pipelines, and modern Full Stack web applications.
            </p>
            <div className="flex space-x-3">
              <Magnetic range={30}>
                <a href="https://github.com/balaadithiya150805-cyber" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl border border-accent/[0.08] dark:border-white/[0.08] bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300" aria-label="GitHub">
                  <FaGithub />
                </a>
              </Magnetic>
              <Magnetic range={30}>
                <a href="https://www.linkedin.com/in/bala-adithiya-7492823a2" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl border border-accent/[0.08] dark:border-white/[0.08] bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
              </Magnetic>
              <Magnetic range={30}>
                <a href="mailto:balaadithiya150805@gmail.com"
                  className="w-10 h-10 rounded-xl border border-accent/[0.08] dark:border-white/[0.08] bg-accent/[0.02] dark:bg-white/[0.03] flex items-center justify-center text-accent/50 dark:text-white/50 hover:text-secondary hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300" aria-label="Email">
                  <FaEnvelope />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-accent dark:text-white font-bold text-xs uppercase tracking-[0.2em] mb-5">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-accent/50 dark:text-white/45">
              <li><Link to="about" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">About Me</Link></li>
              <li><Link to="skills" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">Skills</Link></li>
              <li><Link to="projects" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">Projects</Link></li>
              <li><Link to="timeline" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">Timeline</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-accent dark:text-white font-bold text-xs uppercase tracking-[0.2em] mb-5">Contact Info</h4>
            <ul className="space-y-3 text-sm text-accent/50 dark:text-white/45">
              <li className="flex items-start gap-2.5">
                <FaEnvelope className="text-secondary mt-1 shrink-0" />
                <a href="mailto:balaadithiya150805@gmail.com" className="hover:text-secondary transition-colors break-all">balaadithiya150805@gmail.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-secondary shrink-0" />
                <a href="tel:+919787936185" className="hover:text-secondary transition-colors">+91 9787936185</a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-secondary mt-0.5 shrink-0" />
                <span>Thanjavur, Tamil Nadu, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-accent/[0.06] dark:border-white/[0.06] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[11px] text-accent/35 dark:text-white/30 tracking-wide">
            © {currentYear} Bala Adithiya. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2 text-[11px] text-accent/30 dark:text-white/25 tracking-wide">
            <span>Built with React 19 + TypeScript + Vite + Tailwind CSS</span>
          </div>

          <Link
            to="hero" smooth={true} duration={500}
            className="cursor-pointer w-8 h-8 rounded-full border border-accent/10 dark:border-white/[0.08] flex items-center justify-center text-accent/40 dark:text-white/35 hover:text-secondary hover:border-secondary/30 bg-white/70 dark:bg-white/[0.02] hover:bg-secondary/5 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <FaChevronUp className="text-xs" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
