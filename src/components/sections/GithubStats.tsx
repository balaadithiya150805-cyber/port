import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaStar, FaCodeBranch, FaUsers, FaBookOpen } from 'react-icons/fa';
import { useGitHub, type ContributionDay } from '../../hooks/useGitHub';
import { Card } from '../ui/Card';

export function GithubStats() {
  const { user, repos, stats, contributions, loading, error } = useGitHub();

  // Group real daily contributions into Sunday-Saturday week columns
  const weeks = useMemo(() => {
    if (!contributions.days.length) return [];

    const grid: Array<Array<ContributionDay | null>> = [];
    const firstDate = new Date(`${contributions.days[0].date}T00:00:00`);
    const leadingEmptyDays = firstDate.getDay();

    let currentWeek: Array<ContributionDay | null> = Array(leadingEmptyDays).fill(null);

    for (const day of contributions.days) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        grid.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      grid.push(currentWeek);
    }

    return grid;
  }, [contributions.days]);

  const getLevelClass = (level: number) => {
    switch (level) {
      case 4:
        return 'bg-secondary-dark dark:bg-secondary';
      case 3:
        return 'bg-secondary dark:bg-secondary/80';
      case 2:
        return 'bg-secondary/60 dark:bg-secondary/50';
      case 1:
        return 'bg-secondary/30 dark:bg-secondary/25';
      default:
        return 'bg-accent/[0.04] dark:bg-zinc-800/70';
    }
  };

  if (loading) {
    return (
      <section id="github-stats" className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none text-center">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-8 h-8 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-accent/50 dark:text-zinc-400">
            Loading live GitHub activity...
          </span>
        </div>
      </section>
    );
  }

  const statCards = [
    { label: 'Followers', value: user?.followers ?? 0, icon: <FaUsers className="text-secondary" /> },
    { label: 'Repositories', value: user?.public_repos ?? 0, icon: <FaBookOpen className="text-accent/70 dark:text-zinc-300" /> },
    { label: 'Total Stars', value: stats.totalStars, icon: <FaStar className="text-secondary" /> },
    { label: 'Total Forks', value: stats.totalForks, icon: <FaCodeBranch className="text-secondary" /> }
  ];

  const totalTypedRepos = Object.values(stats.languages).reduce((sum, n) => sum + n, 0) || 1;

  return (
    <section id="github-stats" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <h2 className="text-[11px] font-mono font-medium tracking-[0.25em] text-secondary uppercase mb-3">
            GitHub
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent dark:text-white tracking-tight">
            Open Source <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light">Activity</span>
          </h3>
          <div className="section-divider mt-4" />
        </div>

        {error ? (
          <Card className="p-8 text-center max-w-xl mx-auto">
            <FaGithub className="text-3xl text-accent/50 dark:text-zinc-400 mx-auto mb-3" />
            <p className="text-sm text-accent/70 dark:text-zinc-300 mb-4">
              {error}
            </p>
            <a
              href="https://github.com/balaadithiya150805-cyber"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-secondary-dark dark:text-secondary-light hover:underline"
            >
              View Profile Directly on GitHub
            </a>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Top Numeric Widgets Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {statCards.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <Card className="p-4 sm:p-5 flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-accent/50 dark:text-zinc-400 uppercase tracking-wider font-medium">
                        {stat.label}
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-bold text-accent dark:text-white">
                        {stat.value}
                      </h4>
                    </div>
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-secondary/10 border border-secondary/15 flex items-center justify-center text-lg shrink-0">
                      {stat.icon}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Real Contribution Heatmap Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <Card className="p-6 md:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div className="flex items-center gap-3">
                    <FaGithub className="text-2xl text-accent/60 dark:text-zinc-300" />
                    <div>
                      <h4 className="text-base font-bold text-accent dark:text-white leading-tight tracking-tight">
                        Contribution Activity
                      </h4>
                      <p className="text-xs text-accent/50 dark:text-zinc-400 mt-0.5 font-mono">
                        @balaadithiya150805-cyber · {contributions.totalLastYear} contributions in the last year
                      </p>
                    </div>
                  </div>

                  <a
                    href={user?.html_url || 'https://github.com/balaadithiya150805-cyber'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-secondary-dark dark:text-secondary-light hover:text-secondary transition-colors border border-secondary/25 hover:border-secondary/50 bg-secondary/5 hover:bg-secondary/10 px-4 py-2 rounded-lg text-center"
                  >
                    Visit GitHub Profile
                  </a>
                </div>

                {/* Real Heatmap Grid */}
                {weeks.length > 0 ? (
                  <div className="overflow-x-auto no-scrollbar py-2">
                    <div className="flex gap-[3px] min-w-[640px]">
                      {weeks.map((week, colIdx) => (
                        <div key={colIdx} className="flex flex-col gap-[3px]">
                          {week.map((day, rowIdx) =>
                            day ? (
                              <div
                                key={day.date}
                                title={`${day.count === 0 ? 'No' : day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                                className={`w-[11px] h-[11px] rounded-[2px] ${getLevelClass(day.level)}`}
                              />
                            ) : (
                              <div key={`empty-${colIdx}-${rowIdx}`} className="w-[11px] h-[11px]" />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-accent/50 dark:text-zinc-400 py-4">
                    Contribution graph unavailable right now.
                  </p>
                )}

                {/* Legend */}
                <div className="flex justify-between items-center text-[11px] text-accent/45 dark:text-zinc-500 pt-2 border-t border-accent/[0.06] dark:border-zinc-800">
                  <span>Live GitHub contribution history</span>
                  <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-accent/[0.04] dark:bg-zinc-800/70" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-secondary/30 dark:bg-secondary/25" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-secondary/60 dark:bg-secondary/50" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-secondary dark:bg-secondary/80" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-secondary-dark dark:bg-secondary" />
                    <span>More</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Languages & Repositories */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <Card className="p-6 h-full space-y-5">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-accent/55 dark:text-zinc-400 border-b border-accent/[0.06] dark:border-zinc-800 pb-2.5">
                    Language Ratios
                  </h4>

                  <div className="space-y-4">
                    {Object.entries(stats.languages)
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 5)
                      .map(([lang, count]) => {
                        const percentage = Math.round((count / totalTypedRepos) * 100);

                        return (
                          <div key={lang} className="space-y-1.5">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-semibold text-accent/80 dark:text-zinc-200">{lang}</span>
                              <span className="font-mono text-accent/50 dark:text-zinc-400">{percentage}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-accent/[0.05] dark:bg-zinc-800 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${percentage}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.65, ease: 'easeOut' }}
                                className="h-full rounded-full bg-secondary"
                              />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </Card>
              </div>

              <div className="lg:col-span-2">
                <Card className="p-6 h-full space-y-5">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-accent/55 dark:text-zinc-400 border-b border-accent/[0.06] dark:border-zinc-800 pb-2.5">
                    Public Repositories
                  </h4>

                  <div className="divide-y divide-accent/[0.06] dark:divide-zinc-800 max-h-[260px] overflow-y-auto pr-1 no-scrollbar">
                    {repos.slice(0, 6).map((repo) => (
                      <div key={repo.name} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                        <div className="space-y-0.5 min-w-0">
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-accent dark:text-zinc-100 hover:text-secondary transition-colors truncate block"
                          >
                            {repo.name}
                          </a>
                          <span className="text-xs text-accent/50 dark:text-zinc-400 block truncate">
                            {repo.description}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-xs shrink-0 text-accent/55 dark:text-zinc-400">
                          <span className="flex items-center gap-1 font-mono">
                            <FaStar className="text-secondary text-[11px]" />
                            {repo.stars}
                          </span>
                          <span className="font-mono text-[11px] text-accent/70 dark:text-zinc-300 bg-accent/[0.03] dark:bg-zinc-800 px-2 py-0.5 rounded border border-accent/[0.06] dark:border-zinc-700">
                            {repo.language}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
