import { useState } from 'react';
import { motion } from 'framer-motion';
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
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <h2 className="text-[11px] font-mono font-medium tracking-[0.25em] text-secondary uppercase mb-3">
            My Skillset
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent dark:text-white tracking-tight">
            Core <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light">Competencies</span>
          </h3>
          <div className="section-divider mt-4" />
        </div>

        {/* Circular SVG Competency Charts — subtle fade-in, clean border transition */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-12 sm:mb-16">
          {coreDomains.map((domain, index) => (
            <motion.div
              key={domain.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="bg-white dark:bg-zinc-900/75 p-4 sm:p-5 rounded-2xl border border-accent/[0.08] dark:border-zinc-800 hover:border-secondary/35 dark:hover:border-secondary/30 flex flex-col items-center justify-center transition-colors duration-200"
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
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer px-4 py-2 text-xs font-medium rounded-full border transition-colors duration-200 ${
                activeCategory === cat
                  ? 'bg-accent dark:bg-secondary border-accent dark:border-secondary text-white dark:text-zinc-950 font-semibold'
                  : 'bg-white dark:bg-zinc-900/60 border-accent/10 dark:border-zinc-800 hover:border-secondary/40 text-accent/65 dark:text-zinc-400 hover:text-accent dark:hover:text-zinc-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid — calm fade transitions without layout pop/bounce */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredGroups.map((group) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              <Card className="p-6 md:p-7 h-full">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-accent dark:text-zinc-100 mb-6 border-b border-accent/[0.06] dark:border-zinc-800 pb-3">
                  {group.category}
                </h4>

                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-sm">
                        <span className="flex items-center gap-2.5 text-accent/80 dark:text-zinc-200 font-medium">
                          <span className="text-base flex items-center shrink-0">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-accent/45 dark:text-zinc-500 font-mono text-xs">{skill.level}%</span>
                      </div>

                      <div className="h-1.5 w-full bg-accent/[0.05] dark:bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, ease: 'easeOut' }}
                          className="h-full rounded-full bg-secondary dark:bg-secondary/90"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Complete Resume Tech Stack Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-12"
        >
          <Card className="p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 border-b border-accent/[0.06] dark:border-zinc-800 pb-3">
              <h4 className="text-base font-semibold text-accent dark:text-white tracking-tight">
                Complete Technical Stack
              </h4>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-secondary font-medium">
                Cloud · Backend · ML · DevOps
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumeTechMatrix.map((group) => (
                <div key={group.title} className="space-y-2.5">
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-accent/60 dark:text-zinc-400">
                    {group.title}
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-accent/[0.03] dark:bg-zinc-800/70 border border-accent/[0.06] dark:border-zinc-700/60 text-accent/75 dark:text-zinc-300 font-medium"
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
