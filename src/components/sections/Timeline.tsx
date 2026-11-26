import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaTrophy, FaCalendarAlt, FaStar } from 'react-icons/fa';

interface TimelineItem {
  id: number;
  year: string;
  category: 'education' | 'project' | 'achievement';
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

export function Timeline() {
  const timelineData: TimelineItem[] = [
    {
      id: 1,
      year: '2023 - Present',
      category: 'education',
      title: 'B.E Computer Science Engineering',
      subtitle: 'Parisutham Institute of Technology & Science',
      description: 'Entered college. Focused on core computer science tracks, data structures, algorithms, databases, and structured object architectures.',
      icon: <FaGraduationCap />
    },
    {
      id: 2,
      year: 'Mid 2024',
      category: 'project',
      title: 'Deploys PITS NAS Storage',
      subtitle: 'Campus Private Storage Launch',
      description: 'Engineered role-based secure storage system utilizing encrypted AES directories over Debian server cores for local college networking.',
      icon: <FaCode />
    },
    {
      id: 3,
      year: 'Late 2024',
      category: 'project',
      title: 'Launched FraudShield Classification Engine',
      subtitle: 'AI Fraud Scoring Dashboard',
      description: 'Trained XGBoost classifiers to flag credit anomalies and exposed prediction endpoints via lightweight, high-performance FastAPI backends.',
      icon: <FaCode />
    },
    {
      id: 4,
      year: '2026',
      category: 'achievement',
      title: 'Certified L1 Cloud Engineer (AWS)',
      subtitle: 'Orion Shift IT Genius',
      description: 'Earned the L1 Cloud Engineer certification, demonstrating knowledge of AWS cloud services, IAM, compute, storage, and security.',
      icon: <FaStar />
    },
    {
      id: 5,
      year: 'Mid 2025',
      category: 'achievement',
      title: 'Hackathon Finalist - AI Track',
      subtitle: 'College Technical Symposium Award',
      description: 'Awarded finalist rank in local college tech-fest for presenting a predictive modeling solution targeting retail churn analytics.',
      icon: <FaTrophy />
    },
    {
      id: 6,
      year: 'Late 2025',
      category: 'project',
      title: 'Completed Cloud Autopilot Platform',
      subtitle: 'AI Cost Optimizer Dashboard',
      description: 'Shipped a comprehensive dashboard consolidating cost logs, predicting future expenses, and flagging anomalous billing spikes.',
      icon: <FaCode />
    },
    {
      id: 7,
      year: '2026 - Present',
      category: 'project',
      title: 'Shipped DealDrop+ & Fusion Notes',
      subtitle: 'Senior Projects & Deployments',
      description: 'Architecting e-commerce location pipelines for DealDrop+ and writing offline markdowns for Fusion Notes.',
      icon: <FaCode />
    }
  ];

  return (
    <section id="timeline" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-20">
          <h2 className="text-[10px] font-semibold tracking-[0.3em] text-secondary uppercase mb-3">My Milestones</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-accent dark:text-white tracking-tight">Timeline Roadmap</h3>
          <div className="section-divider mt-5" />
        </div>

        {/* Vertical Timeline Tree */}
        <div className="relative border-l border-accent/10 dark:border-white/[0.08] pl-5 sm:pl-6 md:pl-10 ml-3 sm:ml-4 md:ml-6 space-y-10 sm:space-y-14">
          {timelineData.map((item, idx) => {
            const categoryColors = {
              education: 'border-secondary/30 text-secondary bg-secondary/8 dark:bg-secondary/10',
              project: 'border-accent/20 text-accent/60 bg-accent/[0.04] dark:border-white/15 dark:text-white/60 dark:bg-white/[0.05]',
              achievement: 'border-secondary/40 text-secondary-dark bg-secondary/10 dark:text-secondary-light dark:bg-secondary/10'
            };

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative group"
              >
                <div className={`absolute -left-[35px] sm:-left-[39px] md:-left-[55px] top-1 w-7 h-7 md:w-8 md:h-8 rounded-full border flex items-center justify-center text-xs md:text-sm z-10 transition-transform duration-300 group-hover:scale-110 ${categoryColors[item.category]}`}>
                  {item.icon}
                </div>

                {/* Card Container */}
                <div className="glass-panel p-6 rounded-2xl border border-accent/[0.05] dark:border-white/[0.06] bg-white/80 dark:bg-[#13131f]/90 hover:border-secondary/20 dark:hover:border-secondary/15 transition-all duration-300 relative overflow-hidden">
                  
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-secondary/8 dark:bg-secondary/10 border border-secondary/15 px-2.5 py-1 rounded-md max-w-fit">
                      <FaCalendarAlt className="text-[10px]" />
                      {item.year}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent/30 dark:text-white/25 font-semibold sm:text-right">
                      {item.category}
                    </span>
                  </div>

                  <h4 className="text-lg md:text-xl font-bold text-accent dark:text-white group-hover:text-secondary transition-colors duration-300 tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs md:text-sm text-accent/40 dark:text-white/40 font-medium mt-1 mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-xs md:text-sm text-accent/50 dark:text-white/50 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
