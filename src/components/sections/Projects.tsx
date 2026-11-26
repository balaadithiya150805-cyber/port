import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCloudSun, FaShieldAlt, FaStickyNote, FaMapMarkedAlt, FaHdd, FaCity, FaGamepad } from 'react-icons/fa';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Cloud & Systems' | 'AI / ML' | 'Full Stack' | 'Interactive';
  description: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  icon: React.ReactNode;
  imageUrl: string;
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const projectsData: Project[] = [
    {
      id: 'cloud-autopilot',
      title: 'Cloud Autopilot System',
      subtitle: 'Cloud Cost Guardian',
      category: 'Cloud & Systems',
      description: 'A cloud cost monitoring and analysis platform with dashboards for cost visibility, trend analysis, anomaly detection and 7-day cost prediction.',
      features: ['Cost Prediction Model', 'Cloud Usage Monitoring', 'Anomaly Detection', 'FastAPI Backend'],
      technologies: ['AWS', 'FastAPI', 'React', 'PostgreSQL', 'Python', 'XGBoost'],
      githubUrl: 'https://github.com/balaadithiya150805-cyber/Cloud-Autopilot-System',
      demoUrl: '#',
      icon: <FaCloudSun className="text-xl text-secondary" />,
      imageUrl: '/assets/projects/cloud-autopilot.png',
    },
    {
      id: 'pits-nas',
      title: 'PITS NAS',
      subtitle: 'Private Student Archival System',
      category: 'Cloud & Systems',
      description: 'A secure academic archival platform for centralized student file management with layered authentication, role-based access and storage controls.',
      features: ['Role-Based Authentication', 'Encrypted Storage', 'Debian Linux Core', 'Session Protection'],
      technologies: ['PHP', 'Debian Linux', 'AES-256', 'MySQL', 'CSS3'],
      githubUrl: 'https://github.com/balaadithiya150805-cyber/PITS-NAS',
      demoUrl: '#',
      icon: <FaHdd className="text-xl text-secondary-dark" />,
      imageUrl: '/assets/projects/pits-nas.png',
    },
    {
      id: 'fraudshield',
      title: 'FraudShield',
      subtitle: 'AI Fraud Detection System',
      category: 'AI / ML',
      description: 'An ML-based fraud detection workflow for identifying suspicious transactions using XGBoost classification and cost-sensitive learning.',
      features: ['XGBoost Classification', 'FastAPI Backend', 'Transaction Scoring', 'Analytics Dashboard'],
      technologies: ['Python', 'XGBoost', 'FastAPI', 'Scikit-learn', 'Streamlit'],
      githubUrl: 'https://github.com/balaadithiya150805-cyber/FraudShield',
      demoUrl: '#',
      icon: <FaShieldAlt className="text-xl text-secondary" />,
      imageUrl: '/assets/projects/fraudshield.png',
    },
    {
      id: 'dealdrop',
      title: 'DealDrop+',
      subtitle: 'Hyperlocal E-commerce Platform',
      category: 'Full Stack',
      description: 'A location-based flash-sale platform connecting local stores with nearby customers through geolocation workflows and product management.',
      features: ['Geolocation Matching', 'REST APIs', 'Product Management', 'Interactive Maps'],
      technologies: ['React', 'Node.js', 'MongoDB', 'REST APIs', 'Geolocation'],
      githubUrl: 'https://github.com/balaadithiya150805-cyber/DealDrop-Plus',
      demoUrl: '#',
      icon: <FaMapMarkedAlt className="text-xl text-secondary" />,
      imageUrl: '/assets/projects/dealdrop.png',
    },
    {
      id: 'fusion-notes',
      title: 'Fusion Notes',
      subtitle: 'Smart Note Manager',
      category: 'Full Stack',
      description: 'A web-based note-management application with structured data handling, accessible navigation and a clean user-oriented interface.',
      features: ['Markdown Support', 'Auto-tagging & Search', 'Local Sync', 'Light/Dark Themes'],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage', 'Framer Motion'],
      githubUrl: 'https://github.com/balaadithiya150805-cyber/Fusion-Notes',
      demoUrl: '#',
      icon: <FaStickyNote className="text-xl text-secondary-dark" />,
      imageUrl: '/assets/projects/fusion-notes.png',
    },
    {
      id: 'fix-my-city',
      title: 'Fix My City',
      subtitle: 'Civic Issue Platform',
      category: 'Full Stack',
      description: 'A community-oriented platform for reporting and tracking local civic issues, making submission and categorization easier for users and stakeholders.',
      features: ['Issue Submission', 'Categorization', 'Status Tracking', 'Community Visibility'],
      technologies: ['Web Dev', 'REST APIs', 'Full-Stack', 'Problem Solving'],
      githubUrl: '#',
      demoUrl: '#',
      icon: <FaCity className="text-xl text-secondary" />,
      imageUrl: '/assets/projects/fix-my-city.png',
    },
    {
      id: 'gravion',
      title: 'Gravion',
      subtitle: 'Gravity-Based Game',
      category: 'Interactive',
      description: 'A gravity-based gameplay concept with player movement, obstacle navigation and physics-driven interactions built with Godot engine.',
      features: ['Physics Engine', 'Level Progression', 'Interactive Mechanics', 'Event-Driven Design'],
      technologies: ['Godot', 'Game Dev', 'Physics', 'Interactive Systems'],
      githubUrl: '#',
      demoUrl: '#',
      icon: <FaGamepad className="text-xl text-secondary" />,
      imageUrl: '/assets/projects/gravion.png',
    }
  ];

  const filterCategories = ['All', 'Cloud & Systems', 'AI / ML', 'Full Stack', 'Interactive'];
  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden bg-accent/[0.015] dark:bg-white/[0.015]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-[10px] font-semibold tracking-[0.3em] text-secondary uppercase mb-3">My Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-accent dark:text-white tracking-tight">Featured Projects</h3>
          <div className="section-divider mt-5" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`cursor-pointer px-4 md:px-5 py-2 text-xs md:text-sm font-semibold rounded-full border transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-accent dark:bg-secondary border-accent dark:border-secondary text-white dark:text-accent font-bold'
                  : 'bg-white dark:bg-white/[0.03] border-accent/[0.08] dark:border-white/[0.06] hover:border-secondary/30 text-accent/60 dark:text-white/60 hover:text-accent dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="flex w-full"
            >
              <Card
                tilt={true}
                className="flex flex-col p-0 bg-white dark:bg-[#13131f] border border-accent/[0.05] dark:border-white/[0.05] h-full w-full justify-between group overflow-hidden"
              >
                <div>
                  {/* Image/Mockup Header */}
                  <div className="relative h-48 sm:h-56 w-full bg-accent/[0.03] dark:bg-white/[0.02] overflow-hidden border-b border-accent/[0.05] dark:border-white/[0.05]">
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent z-10 dark:from-black/30" />
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const element = document.getElementById(`img-fallback-${project.id}`);
                        if (element) element.style.display = 'flex';
                      }}
                    />

                    {/* Styled Fallback */}
                    <div
                      id={`img-fallback-${project.id}`}
                      className="absolute inset-0 flex flex-col justify-center items-center bg-gradient-to-br from-accent/[0.03] to-secondary/[0.05] dark:from-white/[0.02] dark:to-secondary/[0.03] p-6 text-center select-none"
                      style={{ display: 'none' }}
                    >
                      <div className="w-16 h-16 rounded-2xl bg-white dark:bg-white/[0.05] border border-accent/[0.08] dark:border-white/[0.08] flex items-center justify-center mb-3">
                        {project.icon}
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-accent/40 dark:text-white/40 font-semibold">{project.subtitle}</span>
                    </div>

                    <div className="absolute top-4 left-4 z-20 text-[10px] uppercase font-bold tracking-[0.15em] px-3 py-1.5 rounded-lg border border-white/15 bg-accent/70 dark:bg-black/60 backdrop-blur-sm text-white/90">
                      {project.subtitle}
                    </div>
                  </div>

                  {/* Text Details Area */}
                  <div className="p-6 md:p-8 space-y-4">
                    <h4 className="text-xl md:text-2xl font-bold text-accent dark:text-white group-hover:text-secondary transition-colors duration-300 tracking-tight">
                      {project.title}
                    </h4>
                    <p className="text-xs md:text-sm text-accent/50 dark:text-white/50 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 pt-2">
                      <h5 className="text-[10px] uppercase tracking-[0.2em] text-accent/30 dark:text-white/25 font-semibold">Key Capabilities</h5>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-accent/60 dark:text-white/60">
                        {project.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-secondary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Badges block */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-accent/[0.05] dark:border-white/[0.05]">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] tracking-wider px-2.5 py-1 rounded-md bg-accent/[0.03] dark:bg-white/[0.04] border border-accent/[0.06] dark:border-white/[0.06] text-accent/60 dark:text-white/60 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA Actions */}
                <div className="px-6 pb-6 md:px-8 md:pb-8 flex gap-4 mt-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                    onClick={(e) => { if (project.githubUrl === '#') e.preventDefault(); }}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs"
                      icon={<FaGithub />}
                      iconPosition="left"
                    >
                      Source Code
                    </Button>
                  </a>
                  <a
                    href={project.demoUrl}
                    onClick={(e) => {
                      if (project.demoUrl === '#') {
                        e.preventDefault();
                      }
                    }}
                    className="flex-1"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full text-xs"
                      icon={<FaExternalLinkAlt />}
                      iconPosition="left"
                    >
                      Live Demo
                    </Button>
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
