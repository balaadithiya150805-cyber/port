import { motion } from 'framer-motion';

interface TimelineItem {
  id: number;
  year: string;
  category: 'Education' | 'Project' | 'Certification' | 'Recognition';
  title: string;
  subtitle: string;
  description: string;
}

export function Timeline() {
  const timelineData: TimelineItem[] = [
    {
      id: 1,
      year: '2023 – Present',
      category: 'Education',
      title: 'B.E. Computer Science and Engineering',
      subtitle: 'Parisutham Institute of Technology and Science, Thanjavur',
      description: 'Core coursework in programming, data structures and algorithms, databases, computer networks, operating systems, cloud computing, and machine learning.'
    },
    {
      id: 2,
      year: 'Mid 2024',
      category: 'Project',
      title: 'PITS NAS — Private Student Archival System',
      subtitle: 'Debian Linux · PHP · Storage Security',
      description: 'Built a centralized academic archival platform with layered authentication, role-based access control, session protection, and storage quotas on Debian Linux.'
    },
    {
      id: 3,
      year: 'Late 2024',
      category: 'Project',
      title: 'FraudShield — AI Fraud Detection System',
      subtitle: 'Python · XGBoost · FastAPI · Streamlit',
      description: 'Implemented preprocessing, cost-sensitive classification with XGBoost and Scikit-learn, and exposed real-time transaction scoring through a FastAPI backend.'
    },
    {
      id: 4,
      year: 'Mid 2025',
      category: 'Recognition',
      title: 'Hackathon Finalist — AI Track',
      subtitle: 'College Technical Symposium',
      description: 'Selected as finalist for building and presenting a predictive analytics model targeting customer churn and operational insights.'
    },
    {
      id: 5,
      year: 'Late 2025',
      category: 'Project',
      title: 'Cloud Autopilot System — Cloud Cost Guardian',
      subtitle: 'AWS · FastAPI · React · PostgreSQL',
      description: 'Engineered a cloud cost visibility and monitoring dashboard incorporating anomaly detection and 7-day spending forecast models.'
    },
    {
      id: 6,
      year: '2026',
      category: 'Certification',
      title: 'Certified L1 Cloud Engineer (AWS)',
      subtitle: 'Orion Shift IT Genius, Thanjavur',
      description: 'Completed hands-on cloud computing training and certification covering AWS core services, IAM, VPC networking, deployment, monitoring, and automation.'
    },
    {
      id: 7,
      year: '2026 – Present',
      category: 'Project',
      title: 'DealDrop+, Fusion Notes & Fix My City',
      subtitle: 'Full-Stack Web Applications',
      description: 'Developed hyperlocal e-commerce workflows, structured digital note management, and community civic issue reporting platforms.'
    }
  ];

  return (
    <section id="timeline" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <h2 className="text-[11px] font-mono font-medium tracking-[0.25em] text-secondary uppercase mb-3">
            Milestones
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent dark:text-white tracking-tight">
            Journey &amp; <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light">Timeline</span>
          </h3>
          <div className="section-divider mt-4" />
        </div>

        {/* Clean Editorial Timeline */}
        <div className="relative space-y-6">
          {/* Vertical hairline on desktop & mobile */}
          <div className="hidden md:block absolute left-[188px] top-3 bottom-3 w-px bg-accent/10 dark:bg-zinc-800" />
          <div className="md:hidden absolute left-3 top-3 bottom-3 w-px bg-accent/10 dark:bg-zinc-800" />

          {timelineData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start pl-8 md:pl-0"
            >
              {/* Left Date & Category Column */}
              <div className="md:col-span-3 md:text-right md:pr-8 pt-0.5">
                <span className="block font-mono text-xs font-semibold text-secondary-dark dark:text-secondary-light">
                  {item.year}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-accent/45 dark:text-zinc-500 mt-1">
                  {item.category}
                </span>
              </div>

              {/* Timeline Node */}
              <div className="hidden md:block absolute left-[184px] top-2 w-2.5 h-2.5 rounded-full bg-white dark:bg-zinc-950 border-2 border-secondary" />
              <div className="md:hidden absolute left-[8px] top-2 w-2.5 h-2.5 rounded-full bg-white dark:bg-zinc-950 border-2 border-secondary" />

              {/* Right Content Card */}
              <div className="md:col-span-9">
                <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-zinc-900/75 border border-accent/[0.08] dark:border-zinc-800 hover:border-secondary/35 dark:hover:border-secondary/30 transition-colors duration-200">
                  <h4 className="text-base sm:text-lg font-bold text-accent dark:text-white tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs font-medium text-accent/55 dark:text-zinc-400 mt-1 mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-accent/65 dark:text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
