import { motion } from 'framer-motion';
import { FaGithub, FaStar, FaCodeBranch, FaUsers, FaBookOpen } from 'react-icons/fa';
import { useGitHub } from '../../hooks/useGitHub';
import { Card } from '../ui/Card';

export function GithubStats() {
  const { user, repos, stats, loading } = useGitHub();

  const generateMockCalendar = () => {
    const calendarGrid = [];
    const seed = 12345;
    let currentSeed = seed;

    const pseudoRandom = () => {
      currentSeed = (currentSeed * 9301 + 49297) % 233280;
      return currentSeed / 233280;
    };

    for (let c = 0; c < 48; c++) {
      const col = [];
      for (let r = 0; r < 7; r++) {
        const val = pseudoRandom();
        let colorClass = 'bg-accent/[0.03] dark:bg-white/[0.02]';
        let title = 'No commits';

        if (val > 0.88) {
          colorClass = 'bg-secondary-dark dark:bg-secondary';
          title = '7+ commits';
        } else if (val > 0.7) {
          colorClass = 'bg-secondary dark:bg-secondary/80';
          title = '4-6 commits';
        } else if (val > 0.5) {
          colorClass = 'bg-secondary/50 dark:bg-secondary/50';
          title = '2-3 commits';
        } else if (val > 0.3) {
          colorClass = 'bg-secondary/25 dark:bg-secondary/25';
          title = '1 commit';
        }
        
        col.push({ colorClass, title });
      }
      calendarGrid.push(col);
    }
    return calendarGrid;
  };

  const calendar = generateMockCalendar();

  if (loading) {
    return (
      <section id="github-stats" className="py-28 px-6 md:px-12 select-none text-center">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-10 h-10 border-3 border-secondary border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-accent/40 dark:text-white/40">Fetching GitHub stats...</span>
        </div>
      </section>
    );
  }

  const statCards = [
    { label: 'Followers', value: user?.followers || 0, icon: <FaUsers className="text-secondary" /> },
    { label: 'Repositories', value: user?.public_repos || 0, icon: <FaBookOpen className="text-accent/60 dark:text-white/60" /> },
    { label: 'Total Stars', value: stats.totalStars, icon: <FaStar className="text-secondary" /> },
    { label: 'Total Forks', value: stats.totalForks, icon: <FaCodeBranch className="text-secondary" /> }
  ];

  return (
    <section id="github-stats" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-20">
          <h2 className="text-[10px] font-semibold tracking-[0.3em] text-secondary uppercase mb-3">GitHub</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-accent dark:text-white tracking-tight">Open Source Statistics</h3>
          <div className="section-divider mt-5" />
        </div>

        <div className="space-y-8">
          {/* Top Numeric Widgets Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {statCards.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Card tilt={false} className="p-5 flex items-center justify-between border border-accent/[0.05] dark:border-white/[0.05] group hover:border-secondary/20 dark:hover:border-secondary/15 transition-all duration-300">
                  <div className="space-y-1">
                    <span className="text-[10px] text-accent/35 dark:text-white/35 uppercase tracking-wider font-semibold">{stat.label}</span>
                    <h4 className="text-2xl sm:text-3xl font-extrabold text-accent dark:text-white">{stat.value}</h4>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-secondary/8 dark:bg-secondary/10 border border-secondary/10 flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform duration-300">
                    {stat.icon}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Contribution Heatmap Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card tilt={false} className="p-6 md:p-8 border border-accent/[0.05] dark:border-white/[0.05] space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div className="flex items-center gap-3">
                  <FaGithub className="text-2xl text-accent/40 dark:text-white/40" />
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-accent dark:text-white leading-tight tracking-tight">Contribution Activity</h4>
                    <p className="text-[10px] text-accent/35 dark:text-white/30 mt-0.5 tracking-wider">@balaadithiya150805-cyber</p>
                  </div>
                </div>
                
                <a
                  href={user?.html_url || `https://github.com/balaadithiya150805-cyber`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-secondary-dark dark:text-secondary hover:text-secondary transition-colors cursor-pointer border border-secondary/20 hover:border-secondary/40 bg-secondary/5 hover:bg-secondary/10 px-4 py-2 rounded-lg text-center"
                >
                  Visit GitHub Profile
                </a>
              </div>

              {/* Heatmap Grid */}
              <div className="overflow-x-auto no-scrollbar py-2">
                <div className="flex gap-[3px] min-w-[620px]">
                  {calendar.map((week, colIdx) => (
                    <div key={colIdx} className="flex flex-col gap-[3px]">
                      {week.map((day, rowIdx) => (
                        <div
                          key={rowIdx}
                          title={day.title}
                          className={`w-[11px] h-[11px] rounded-[2px] transition-colors duration-300 ${day.colorClass}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Heatmap Labels */}
              <div className="flex justify-between items-center text-[10px] text-accent/30 dark:text-white/25 pt-2 border-t border-accent/[0.04] dark:border-white/[0.04]">
                <span>Activity patterns</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-accent/[0.03] dark:bg-white/[0.02]" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-secondary/25" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-secondary/50" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-secondary" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-secondary-dark" />
                  <span>More</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Languages & Repos */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <Card tilt={false} className="p-6 h-full border border-accent/[0.05] dark:border-white/[0.05] space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent/50 dark:text-white/50 border-b border-accent/[0.05] dark:border-white/[0.05] pb-2">
                  Language Ratios
                </h4>
                
                <div className="space-y-4">
                  {Object.entries(stats.languages)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 4)
                    .map(([lang, count], idx) => {
                      const totalRepos = repos.length || 1;
                      const percentage = Math.round((count / totalRepos) * 100);
                      const colors = ['bg-secondary', 'bg-accent-light dark:bg-secondary-dark', 'bg-secondary-dark', 'bg-accent/30 dark:bg-secondary/40'];
                      
                      return (
                        <div key={lang} className="space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-accent/70 dark:text-white/70">{lang}</span>
                            <span className="text-accent/35 dark:text-white/35">{percentage}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-accent/[0.04] dark:bg-white/[0.04] rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${percentage}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                              className={`h-full rounded-full ${colors[idx % colors.length]}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <Card tilt={false} className="p-6 h-full border border-accent/[0.05] dark:border-white/[0.05] space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent/50 dark:text-white/50 border-b border-accent/[0.05] dark:border-white/[0.05] pb-2">
                  Active Repositories
                </h4>
                
                <div className="divide-y divide-accent/[0.04] dark:divide-white/[0.04] max-h-[260px] overflow-y-auto pr-2 no-scrollbar">
                  {repos.slice(0, 4).map((repo) => (
                    <div key={repo.name} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group">
                      <div className="space-y-1 truncate">
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-accent dark:text-white hover:text-secondary transition-colors truncate block tracking-tight"
                        >
                          {repo.name}
                        </a>
                        <span className="text-xs text-accent/40 dark:text-white/40 block truncate max-w-md">
                          {repo.description}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs shrink-0 text-accent/40 dark:text-white/40">
                        <span className="flex items-center gap-1">
                          <FaStar className="text-secondary" />
                          {repo.stars}
                        </span>
                        <span className="font-medium text-accent/50 dark:text-white/50 bg-accent/[0.03] dark:bg-white/[0.04] px-2 py-0.5 rounded border border-accent/[0.06] dark:border-white/[0.06]">
                          {repo.language}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
