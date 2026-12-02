import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaUniversity, FaBookOpen, FaAward } from 'react-icons/fa';
import { Card } from '../ui/Card';

export function Education() {
  const academicHighlights = [
    { title: 'Core Computer Science', desc: 'Programming, Data Structures & Algorithms, Operating Systems, and Database Management.' },
    { title: 'Cloud & Networking', desc: 'Computer Networks, virtualized environments, cloud security principles, and AWS tooling.' },
    { title: 'Machine Learning & AI', desc: 'Model training, preprocessing, classification, anomaly detection, and Python workflows.' },
    { title: 'Web Technologies', desc: 'Designing and deploying full-stack web applications using FastAPI, Node.js, and React.' }
  ];

  const trainingExperience = [
    {
      title: 'Cloud Computing Training & Certification',
      org: 'Orion Shift IT Genius, Thanjavur',
      period: '2026',
      desc: 'Completed cloud computing training with hands-on exposure to AWS services, cloud infrastructure, deployment, monitoring, networking, identity and application integration.'
    },
    {
      title: 'Technical Project Training',
      org: 'Academic / Project-Based Development',
      period: '2025 – Present',
      desc: 'Built and documented practical applications across cloud computing, machine learning, full-stack development, private cloud storage and problem-solving systems.'
    }
  ];

  return (
    <section id="education" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden bg-accent/[0.015] dark:bg-white/[0.015]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <h2 className="text-[11px] font-mono font-medium tracking-[0.25em] text-secondary uppercase mb-3">Education</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent dark:text-white tracking-tight">
            Academic <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light">Journey</span>
          </h3>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left Details Card Column */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 border border-secondary/15 flex items-center justify-center text-secondary text-2xl mb-6">
                  <FaGraduationCap />
                </div>

                <h4 className="text-2xl font-bold text-accent dark:text-white mb-2 leading-tight">
                  Bachelor of Engineering
                </h4>
                <p className="text-secondary font-semibold text-sm mb-5">
                  Computer Science Engineering
                </p>

                <div className="flex flex-col gap-3 text-accent/50 dark:text-white/45 text-sm border-t border-accent/[0.06] dark:border-white/[0.06] pt-5 mt-5">
                  <div className="flex items-center gap-3">
                    <FaUniversity className="text-secondary/70 shrink-0" />
                    <span className="font-semibold text-accent/75 dark:text-white/70">Parisutham Institute of Technology and Science</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="text-secondary/70 shrink-0" />
                    <span>2023 – Present</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Training Experience */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-6">
                <h4 className="text-sm font-bold text-accent dark:text-white flex items-center gap-2 mb-5">
                  <FaAward className="text-secondary" />
                  Training & Experience
                </h4>
                <div className="space-y-4">
                  {trainingExperience.map((exp, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-accent/[0.015] dark:bg-white/[0.02] border border-accent/[0.04] dark:border-white/[0.04]">
                      <h5 className="font-bold text-accent/80 dark:text-white/80 text-sm mb-1">{exp.title}</h5>
                      <p className="text-[11px] text-secondary font-medium mb-2">{exp.org} · {exp.period}</p>
                      <p className="text-xs text-accent/45 dark:text-white/40 leading-relaxed">{exp.desc}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Right Highlights Grid Column */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-base font-bold text-accent dark:text-white flex items-center gap-2.5 mb-2">
              <FaBookOpen className="text-secondary" />
              Focus Areas & Core Coursework
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {academicHighlights.map((hl, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-white dark:bg-[#13131f] border border-accent/[0.05] dark:border-white/[0.05] hover:border-secondary/20 dark:hover:border-secondary/15 transition-all duration-300 group"
                >
                  <h5 className="font-bold text-accent dark:text-white mb-2 text-sm md:text-base group-hover:text-secondary transition-colors duration-300">{hl.title}</h5>
                  <p className="text-xs md:text-sm text-accent/45 dark:text-white/45 leading-relaxed">{hl.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
