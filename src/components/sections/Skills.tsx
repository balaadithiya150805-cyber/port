import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPython, FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaAws,
  FaLinux, FaGitAlt, FaServer, FaCogs, FaCloud,
  FaBrain, FaDatabase
} from 'react-icons/fa';
import {
  SiJavascript, SiTypescript, SiTailwindcss, SiVite,
  SiFastapi, SiMongodb, SiPostgresql, SiMysql
} from 'react-icons/si';
import { CircularChart } from '../ui/CircularChart';
import { Card } from '../ui/Card';

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

interface SkillGroup {
  category: string;
  skills: Skill[];
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const coreDomains = [
    { label: 'AWS Cloud', percentage: 80, color: 'gold' as const },
    { label: 'Machine Learning', percentage: 75, color: 'dark' as const },
    { label: 'Backend API Design', percentage: 85, color: 'gold' as const },
    { label: 'Frontend Design', percentage: 80, color: 'dark' as const }
  ];

  const skillGroups: SkillGroup[] = [
    {
      category: 'Programming',
      skills: [
        { name: 'Python', level: 90, icon: <FaPython className="text-yellow-600 dark:text-yellow-500" /> },
        { name: 'TypeScript', level: 85, icon: <SiTypescript className="text-[#3178c6]" /> },
        { name: 'JavaScript', level: 85, icon: <SiJavascript className="text-amber-500" /> },
        { name: 'HTML5', level: 90, icon: <FaHtml5 className="text-secondary" /> },
        { name: 'CSS3', level: 85, icon: <FaCss3Alt className="text-accent-light dark:text-secondary-light" /> }
      ]
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 85, icon: <FaReact className="text-secondary" /> },
        { name: 'Tailwind CSS', level: 90, icon: <SiTailwindcss className="text-secondary-dark" /> },
        { name: 'Vite', level: 80, icon: <SiVite className="text-accent-light dark:text-secondary" /> }
      ]
    },
    {
      category: 'Backend & DB',
      skills: [
        { name: 'FastAPI', level: 85, icon: <SiFastapi className="text-[#059669]" /> },
        { name: 'Node.js', level: 75, icon: <FaNodeJs className="text-green-600" /> },
        { name: 'PostgreSQL', level: 80, icon: <SiPostgresql className="text-accent-light dark:text-secondary" /> },
        { name: 'MongoDB', level: 80, icon: <SiMongodb className="text-green-600" /> },
        { name: 'MySQL', level: 75, icon: <SiMysql className="text-accent-light dark:text-secondary-dark" /> }
      ]
    },
    {
      category: 'Cloud & DevOps',
      skills: [
        { name: 'AWS Cloud', level: 80, icon: <FaAws className="text-secondary" /> },
        { name: 'EC2 & S3', level: 80, icon: <FaServer className="text-secondary-dark" /> },
        { name: 'IAM Security', level: 75, icon: <FaCogs className="text-accent-light dark:text-secondary" /> },
        { name: 'VPC & Monitor', level: 70, icon: <FaCloud className="text-secondary" /> }
      ]
    },
    {
      category: 'Other Tools',
      skills: [
        { name: 'Linux OS', level: 80, icon: <FaLinux className="text-accent/70 dark:text-white/80" /> },
        { name: 'Git & GitHub', level: 85, icon: <FaGitAlt className="text-secondary-dark dark:text-secondary" /> },
        { name: 'REST APIs', level: 90, icon: <FaDatabase className="text-secondary" /> },
        { name: 'Machine Learning', level: 75, icon: <FaBrain className="text-accent-light dark:text-secondary-dark" /> }
      ]
    }
  ];

  const resumeTechMatrix = [
    {
      title: 'Cloud & AWS',
      items: ['AWS', 'IAM', 'VPC', 'EC2', 'S3', 'RDS', 'DynamoDB', 'Lambda', 'CloudWatch', 'SNS', 'SQS', 'EventBridge', 'API Gateway', 'CloudFront', 'Route 53', 'EFS', 'Elastic Beanstalk', 'CloudFormation']
    },
    {
      title: 'Backend & APIs',
      items: ['FastAPI', 'Node.js', 'Express.js', 'REST API Development', 'Uvicorn']
    },
    {
      title: 'Frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Streamlit']
    },
    {
      title: 'Databases',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB']
    },
    {
      title: 'ML / AI',
      items: ['Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Model Training', 'Preprocessing', 'Classification', 'Anomaly Detection']
    },
    {
      title: 'DevOps & Tools',
      items: ['Linux', 'Git', 'GitHub', 'Terraform', 'Docker', 'Postman', 'Vercel', 'Render', 'VS Code', 'Jupyter Notebook']
    }
  ];

  const categories = ['All', ...skillGroups.map(g => g.category)];

  const filteredGroups = activeCategory === 'All'
    ? skillGroups
    : skillGroups.filter(g => g.category === activeCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-20">
          <h2 className="text-[10px] font-semibold tracking-[0.3em] text-secondary uppercase mb-3">My Skillset</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-accent dark:text-white tracking-tight">Core Competencies</h3>
          <div className="section-divider mt-5" />
        </div>

        {/* Circular SVG Competency Charts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-14 sm:mb-20 justify-center items-center">
          {coreDomains.map((domain, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-[#13131f] p-3 sm:p-5 rounded-2xl border border-accent/[0.05] dark:border-white/[0.05] flex flex-col items-center justify-center hover:border-secondary/20 dark:hover:border-secondary/15 transition-all duration-300"
            >
              <CircularChart
                percentage={domain.percentage}
                label={domain.label}
                color={domain.color}
              />
            </motion.div>
          ))}
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer px-4 md:px-5 py-2 text-xs md:text-sm font-semibold rounded-full border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-accent dark:bg-secondary border-accent dark:border-secondary text-white dark:text-accent font-bold'
                  : 'bg-white dark:bg-white/[0.03] border-accent/[0.08] dark:border-white/[0.06] hover:border-secondary/30 text-accent/60 dark:text-white/60 hover:text-accent dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group, groupIdx) => (
              <motion.div
                layout
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <Card
                  tilt={false}
                  className="p-6 md:p-8 h-full"
                >
                  <h4 className="text-base font-bold text-accent dark:text-white mb-6 border-b border-accent/[0.06] dark:border-white/[0.06] pb-3 flex items-center justify-between tracking-wide">
                    <span>{group.category}</span>
                  </h4>

                  <div className="space-y-5">
                    {group.skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="flex items-center gap-2.5 text-accent/70 dark:text-white/70 font-medium">
                            <span className="text-lg flex items-center shrink-0">{skill.icon}</span>
                            {skill.name}
                          </span>
                          <span className="text-accent/30 dark:text-white/30 font-mono text-xs">{skill.level}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="h-1.5 w-full bg-accent/[0.04] dark:bg-white/[0.04] rounded-full overflow-hidden relative">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                            className={`h-full rounded-full ${
                              groupIdx % 2 === 0
                                ? 'bg-gradient-to-r from-secondary to-secondary-light'
                                : 'bg-gradient-to-r from-accent-light to-accent/60 dark:from-secondary-dark dark:to-secondary/50'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Complete Resume Tech Stack Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <Card tilt={false} className="p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 border-b border-accent/[0.06] dark:border-white/[0.06] pb-3">
              <h4 className="text-base font-bold text-accent dark:text-white tracking-wide">
                Complete Technical Stack
              </h4>
              <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-semibold">
                Cloud · Backend · ML · DevOps
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumeTechMatrix.map((group) => (
                <div key={group.title} className="space-y-2.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-accent/60 dark:text-white/60">
                    {group.title}
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-accent/[0.03] dark:bg-white/[0.04] border border-accent/[0.06] dark:border-white/[0.06] text-accent/75 dark:text-white/70 hover:border-secondary/40 hover:text-secondary transition-colors duration-200 font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
