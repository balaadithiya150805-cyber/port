import { motion } from 'framer-motion';
import { FaCertificate, FaPython, FaAws, FaExternalLinkAlt } from 'react-icons/fa';
import { Card } from '../ui/Card';

interface Certification {
  title: string;
  issuer: string;
  status: 'Completed' | 'In Progress';
  description: string;
  icon: React.ReactNode;
  url: string;
}

export function Certifications() {
  const certificationsData: Certification[] = [
    {
      title: 'L1 Cloud Engineer (AWS)',
      issuer: 'Orion Shift IT Genius',
      status: 'Completed',
      description: 'Certified in AWS cloud engineering fundamentals including cloud architecture, IAM, compute, storage, networking, and security monitoring.',
      icon: <FaAws className="text-3xl text-secondary" />,
      url: '#',
    },
    {
      title: 'Python Programming Certification',
      issuer: 'EK Academy',
      status: 'Completed',
      description: 'Comprehensive certification in scripting, object-oriented concepts, asynchronous handling, data science workflows, and model pipelines.',
      icon: <FaPython className="text-3xl text-secondary-dark dark:text-secondary-light" />,
      url: '#',
    }
  ];

  return (
    <section id="certifications" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden bg-accent/[0.015] dark:bg-white/[0.015]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-20">
          <h2 className="text-[10px] font-semibold tracking-[0.3em] text-secondary uppercase mb-3">Qualifications</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-accent dark:text-white tracking-tight">Certifications</h3>
          <div className="section-divider mt-5" />
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <Card
                tilt={true}
                className="h-full bg-white dark:bg-[#13131f] border border-accent/[0.05] dark:border-white/[0.05] p-6 md:p-8 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Top Row Icon + Status */}
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-secondary/8 dark:bg-secondary/10 border border-secondary/12 flex items-center justify-center">
                      {cert.icon}
                    </div>
                    <span className={`font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border ${
                      cert.status === 'Completed'
                        ? 'border-emerald-500/20 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/8 dark:text-emerald-400'
                        : 'border-amber-500/20 bg-amber-50 text-amber-700 dark:bg-amber-500/8 dark:text-amber-400'
                    }`}>
                      {cert.status}
                    </span>
                  </div>

                  {/* Text Description */}
                  <div className="space-y-2">
                    <h4 className="text-lg md:text-xl font-bold text-accent dark:text-white leading-snug tracking-tight">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-accent/35 dark:text-white/30">
                      Issued by: {cert.issuer}
                    </p>
                    <p className="text-xs md:text-sm text-accent/50 dark:text-white/50 leading-relaxed pt-2">
                      {cert.description}
                    </p>
                  </div>
                </div>

                {/* Verification CTA Link */}
                <div className="mt-8 pt-4 border-t border-accent/[0.06] dark:border-white/[0.06]">
                  <a
                    href={cert.url}
                    onClick={(e) => {
                      if (cert.url === '#') {
                        e.preventDefault();
                      }
                    }}
                    className="inline-flex items-center text-xs font-semibold text-secondary-dark dark:text-secondary hover:text-secondary transition-colors gap-2.5 cursor-pointer"
                  >
                    <FaCertificate className="text-sm" />
                    <span>{cert.status === 'Completed' ? 'Verify Credentials' : 'Course Details'}</span>
                    <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
