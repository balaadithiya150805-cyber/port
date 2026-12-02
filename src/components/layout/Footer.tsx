import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaChevronUp } from 'react-icons/fa';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-accent/[0.08] dark:border-zinc-800 bg-white/80 dark:bg-[#0e0e11] pt-14 pb-8 px-4 sm:px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-10">
          {/* Brand/Summary column */}
          <div className="md:col-span-2">
            <Link to="hero" smooth={true} duration={500} className="cursor-pointer font-bold text-xl flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-lg bg-accent dark:bg-secondary flex items-center justify-center text-white dark:text-zinc-950 font-bold text-sm tracking-wider">
                BA
              </span>
              <span className="text-accent dark:text-white tracking-wide">
                Bala <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light text-2xl">Adithiya</span>
              </span>
            </Link>
            <p className="text-accent/60 dark:text-zinc-400 text-sm max-w-sm mb-5 leading-relaxed">
              Computer Science Engineering student specializing in AWS cloud infrastructure, machine learning pipelines, and modern full-stack web applications.
            </p>
            <div className="flex space-x-2.5">
              <a
                href="https://github.com/balaadithiya150805-cyber"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-accent/10 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-accent/60 dark:text-zinc-400 hover:text-secondary hover:border-secondary/40 transition-colors"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/bala-adithiya-7492823a2"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-accent/10 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-accent/60 dark:text-zinc-400 hover:text-secondary hover:border-secondary/40 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:balaadithiya150805@gmail.com"
                className="w-9 h-9 rounded-lg border border-accent/10 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-accent/60 dark:text-zinc-400 hover:text-secondary hover:border-secondary/40 transition-colors"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-accent dark:text-zinc-100 font-semibold text-xs font-mono uppercase tracking-[0.2em] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-accent/60 dark:text-zinc-400">
              <li><Link to="about" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">About Me</Link></li>
              <li><Link to="skills" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">Skills</Link></li>
              <li><Link to="projects" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">Projects</Link></li>
              <li><Link to="timeline" smooth={true} duration={500} offset={-70} className="hover:text-secondary transition-colors cursor-pointer">Timeline</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-accent dark:text-zinc-100 font-semibold text-xs font-mono uppercase tracking-[0.2em] mb-4">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-accent/60 dark:text-zinc-400">
              <li className="flex items-start gap-2.5">
                <FaEnvelope className="text-secondary mt-1 shrink-0" />
                <a href="mailto:balaadithiya150805@gmail.com" className="hover:text-secondary transition-colors break-all">
                  balaadithiya150805@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-secondary shrink-0" />
                <a href="tel:+919787936185" className="hover:text-secondary transition-colors">
                  +91 9787936185
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-secondary mt-0.5 shrink-0" />
                <span>Thanjavur, Tamil Nadu, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Bottom Bar — No Watermark */}
        <div className="border-t border-accent/[0.06] dark:border-zinc-800 pt-6 flex items-center justify-between gap-4">
          <p className="text-xs text-accent/50 dark:text-zinc-500">
            © {currentYear} Bala Adithiya. All rights reserved.
          </p>

          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="cursor-pointer w-8 h-8 rounded-full border border-accent/10 dark:border-zinc-800 flex items-center justify-center text-accent/55 dark:text-zinc-400 hover:text-secondary hover:border-secondary/40 transition-colors"
            aria-label="Scroll to top"
          >
            <FaChevronUp className="text-xs" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
