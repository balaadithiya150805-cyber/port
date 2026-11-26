import { motion } from 'framer-motion';
import { FaCloud, FaBrain, FaCode, FaGraduationCap, FaMapMarkerAlt, FaEnvelope, FaLanguage } from 'react-icons/fa';
import { Card } from '../ui/Card';

export function About() {
  const focusAreas = [
    {
      icon: <FaCloud className="text-2xl text-secondary" />,
      title: 'Cloud Computing',
      description: 'Architecting secure infrastructure deployments on AWS (EC2, S3, IAM, VPC, CloudWatch) using best security & budget practices.'
    },
    {
      icon: <FaBrain className="text-2xl text-secondary-dark" />,
      title: 'AI & Machine Learning',
      description: 'Training and deploying supervised networks like XGBoost using Python and FastAPI for real-time predictions and anomaly detection.'
    },
    {
      icon: <FaCode className="text-2xl text-secondary" />,
      title: 'Full Stack Development',
      description: 'Engineering responsive UIs with React/Tailwind and creating high-performance backend APIs with FastAPI & Node.js.'
    }
  ];

  const infoDetails = [
    { icon: <FaGraduationCap className="text-secondary" />, label: 'Education', value: 'B.E Computer Science Engineering' },
    { icon: <FaMapMarkerAlt className="text-secondary" />, label: 'Location', value: 'Thanjavur, Tamil Nadu, India' },
    { icon: <FaEnvelope className="text-secondary" />, label: 'Email', value: 'balaadithiya150805@gmail.com' },
    { icon: <FaLanguage className="text-secondary" />, label: 'Languages', value: 'English (Proficient) · Tamil (Native) · Hindi (Basic)' }
  ];

  const softSkills = ['Problem Solving', 'Quick Learning', 'Team Collaboration', 'Time Management', 'Adaptability', 'Presentation Skills', 'Self-Motivated'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-20">
          <h2 className="text-[10px] font-semibold tracking-[0.3em] text-secondary uppercase mb-3">About Me</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-accent dark:text-white tracking-tight">Who I Am</h3>
          <div className="section-divider mt-5" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start"
        >
          {/* Left Text Bio Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h4 variants={itemVariants} className="text-xl font-bold text-accent dark:text-white tracking-tight">
              An aspiring Cloud Engineer & Software Developer
            </motion.h4>

            <motion.p variants={itemVariants} className="text-accent/55 dark:text-white/55 leading-relaxed text-sm sm:text-base">
              I am a motivated Computer Science Engineering student with hands-on experience in AWS cloud services, Python, backend development, machine learning and full-stack applications. Experienced in building practical projects involving cloud monitoring, infrastructure concepts, APIs, databases, secure file systems and intelligent automation.
            </motion.p>

            <motion.p variants={itemVariants} className="text-accent/55 dark:text-white/55 leading-relaxed text-sm sm:text-base">
              Seeking opportunities to contribute to cloud engineering, DevOps and software development teams while continuing to deepen skills in infrastructure, automation and scalable systems.
            </motion.p>

            {/* Quick Details */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-accent/[0.06] dark:border-white/[0.06]"
            >
              {infoDetails.map((info, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-accent/[0.015] dark:bg-white/[0.02] border border-accent/[0.04] dark:border-white/[0.04] hover:border-secondary/20 transition-all duration-300">
                  <span className="text-lg mt-0.5">{info.icon}</span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] text-accent/30 dark:text-white/25 font-semibold uppercase tracking-wider">{info.label}</span>
                    <span className="text-sm font-semibold text-accent/80 dark:text-white/75 break-words">{info.value}</span>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Soft Skills */}
            <motion.div variants={itemVariants} className="pt-4">
              <h5 className="text-[10px] font-semibold tracking-[0.2em] text-accent/30 dark:text-white/25 uppercase mb-3">Soft Skills</h5>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill, idx) => (
                  <span key={idx} className="text-[11px] px-3 py-1.5 rounded-lg bg-secondary/8 dark:bg-secondary/10 text-secondary-dark dark:text-secondary-light border border-secondary/10 font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Cards Focus Column */}
          <div className="lg:col-span-5 flex flex-col gap-5 w-full">
            {focusAreas.map((area, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card
                  tilt={false}
                  className="flex gap-4 p-5 items-start group hover:translate-x-1 transition-transform duration-300"
                >
                  <div className="p-3.5 rounded-xl bg-secondary/8 dark:bg-secondary/10 border border-secondary/10 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    {area.icon}
                  </div>
                  <div className="flex flex-col">
                    <h5 className="text-base font-bold text-accent dark:text-white group-hover:text-secondary transition-colors duration-300">
                      {area.title}
                    </h5>
                    <p className="text-xs text-accent/45 dark:text-white/45 leading-relaxed mt-1.5">
                      {area.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* Career Focus */}
            <motion.div variants={itemVariants}>
              <Card tilt={false} className="p-5">
                <h5 className="text-[10px] font-semibold tracking-[0.2em] text-accent/30 dark:text-white/25 uppercase mb-3">Career Focus</h5>
                <div className="flex flex-wrap gap-2">
                  {['L1 Cloud Engineer', 'Cloud Engineer', 'Junior DevOps', 'AWS Support/Ops', 'Backend Developer'].map((role, idx) => (
                    <span key={idx} className="text-[11px] px-3 py-1.5 rounded-lg bg-accent/[0.03] dark:bg-white/[0.04] text-accent/60 dark:text-white/60 border border-accent/[0.06] dark:border-white/[0.06] font-medium">
                      {role}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
