import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaCloudSun, FaShieldAlt, FaStickyNote, FaMapMarkedAlt, FaHdd, FaCity, FaGamepad } from 'react-icons/fa';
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
  githubUrl: string | null;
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
      githubUrl: 'https://github.com/balaadithiya150805-cyber/pitproject2updated',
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
      githubUrl: 'https://github.com/balaadithiya150805-cyber/FRAUDSHIELD',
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
      githubUrl: 'https://github.com/balaadithiya150805-cyber/Dealdrop',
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
      githubUrl: 'https://github.com/balaadithiya150805-cyber/fusionnotes',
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
      githubUrl: 'https://github.com/balaadithiya150805-cyber/FIXMYCITY',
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
      githubUrl: 'https://github.com/balaadithiya150805-cyber/gravion',
      icon: <FaGamepad className="text-xl text-secondary" />,
      imageUrl: '/assets/projects/gravion.png',
    }
  ];

  const filterCategories = ['All', 'Cloud & Systems', 'AI / ML', 'Full Stack', 'Interactive'];
  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none bg-accent/[0.015] dark:bg-white/[0.015]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-[11px] font-mono font-medium tracking-[0.25em] text-secondary uppercase mb-3">
            My Portfolio
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent dark:text-white tracking-tight">
            Featured <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light">Projects</span>
          </h3>
          <div className="section-divider mt-4" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`cursor-pointer px-4 py-2 text-xs font-medium rounded-full border transition-colors duration-200 ${
                activeFilter === cat
                  ? 'bg-accent dark:bg-secondary border-accent dark:border-secondary text-white dark:text-zinc-950 font-semibold'
                  : 'bg-white dark:bg-zinc-900/60 border-accent/10 dark:border-zinc-800 hover:border-secondary/40 text-accent/65 dark:text-zinc-400 hover:text-accent dark:hover:text-zinc-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="flex w-full"
            >
              <Card className="flex flex-col p-0 h-full w-full justify-between group overflow-hidden">
                <div>
                  {/* Image/Mockup Header */}
                  <div className="relative h-48 sm:h-52 w-full bg-warm dark:bg-zinc-900 overflow-hidden border-b border-accent/[0.06] dark:border-zinc-800">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const element = document.getElementById(`img-fallback-${project.id}`);
                        if (element) element.style.display = 'flex';
                      }}
                    />

                    {/* Clean Fallback */}
                    <div
                      id={`img-fallback-${project.id}`}
                      className="absolute inset-0 flex flex-col justify-center items-center bg-warm/70 dark:bg-zinc-900 p-6 text-center select-none"
                      style={{ display: 'none' }}
                    >
                      <div className="w-14 h-14 rounded-xl bg-white dark:bg-zinc-800 border border-accent/[0.08] dark:border-zinc-700 flex items-center justify-center mb-3">
                        {project.icon}
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent/50 dark:text-zinc-400">
                        {project.subtitle}
                      </span>
                    </div>

                    <div className="absolute top-3.5 left-3.5 z-20 text-[10px] font-mono uppercase font-medium tracking-wider px-2.5 py-1 rounded-md border border-white/15 bg-zinc-950/70 backdrop-blur-sm text-white/90">
                      {project.subtitle}
                    </div>
                  </div>

                  {/* Text Details Area */}
                  <div className="p-6 md:p-7 space-y-4">
                    <h4 className="text-xl font-bold text-accent dark:text-white group-hover:text-secondary-dark dark:group-hover:text-secondary-light transition-colors duration-200 tracking-tight">
                      {project.title}
                    </h4>
                    <p className="text-xs md:text-sm text-accent/65 dark:text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 pt-1">
                      <h5 className="text-[10px] font-mono uppercase tracking-[0.18em] text-accent/45 dark:text-zinc-500 font-medium">
                        Key Capabilities
                      </h5>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-accent/70 dark:text-zinc-300">
                        {project.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-secondary shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-accent/[0.06] dark:border-zinc-800">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-accent/[0.03] dark:bg-zinc-800/70 border border-accent/[0.06] dark:border-zinc-700/60 text-accent/70 dark:text-zinc-300 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Source Code CTA Only */}
                <div className="px-6 pb-6 md:px-7 md:pb-7 mt-auto">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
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
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled
                      className="w-full text-xs"
                      icon={<FaGithub />}
                      iconPosition="left"
                    >
                      Source Code
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
