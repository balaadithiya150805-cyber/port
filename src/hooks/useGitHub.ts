import { useState, useEffect } from 'react';

export interface GitHubUser {
  name: string;
  bio: string;
  followers: number;
  public_repos: number;
  avatar_url: string;
  html_url: string;
}

export interface GitHubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
  updatedAt: string;
}

export interface GitHubStats {
  totalStars: number;
  totalForks: number;
  languages: { [key: string]: number };
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributions {
  totalLastYear: number;
  days: ContributionDay[];
}

const USERNAME = 'balaadithiya150805-cyber';
const CACHE_KEY = 'github_portfolio_cache_v2';
const CACHE_TIME_KEY = 'github_portfolio_cache_time_v2';
const CACHE_TTL_MS = 30 * 60 * 1000;

export function useGitHub() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [stats, setStats] = useState<GitHubStats>({ totalStars: 0, totalForks: 0, languages: {} });
  const [contributions, setContributions] = useState<GitHubContributions>({ totalLastYear: 0, days: [] });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const cachedData = localStorage.getItem(CACHE_KEY);
        const cachedTime = localStorage.getItem(CACHE_TIME_KEY);

        if (cachedData && cachedTime && Date.now() - parseInt(cachedTime, 10) < CACHE_TTL_MS) {
          const parsed = JSON.parse(cachedData);
          setUser(parsed.user);
          setRepos(parsed.repos);
          setStats(parsed.stats);
          setContributions(parsed.contributions);
          setError(null);
          setLoading(false);
          return;
        }

        const [userRes, reposRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`),
          fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`)
        ]);

        if (!userRes.ok) throw new Error('Failed to fetch GitHub profile');
        if (!reposRes.ok) throw new Error('Failed to fetch GitHub repositories');

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        let contribData: GitHubContributions = { totalLastYear: 0, days: [] };
        if (contribRes.ok) {
          const rawContrib = await contribRes.json();
          const days: ContributionDay[] = Array.isArray(rawContrib.contributions)
            ? rawContrib.contributions
            : [];
          const totalFromApi =
            typeof rawContrib?.total?.lastYear === 'number'
              ? rawContrib.total.lastYear
              : days.reduce((sum, d) => sum + (d.count || 0), 0);
          contribData = {
            totalLastYear: totalFromApi,
            days
          };
        }

        const formattedUser: GitHubUser = {
          name: userData.name || 'Bala Adithiya',
          bio: userData.bio || '',
          followers: typeof userData.followers === 'number' ? userData.followers : 0,
          public_repos: typeof userData.public_repos === 'number' ? userData.public_repos : 0,
          avatar_url: userData.avatar_url || '',
          html_url: userData.html_url || `https://github.com/${USERNAME}`,
        };

        let totalStars = 0;
        let totalForks = 0;
        const languages: { [key: string]: number } = {};

        if (Array.isArray(reposData)) {
          reposData.forEach((r: any) => {
            totalStars += r.stargazers_count || 0;
            totalForks += r.forks_count || 0;
            if (!r.fork && r.language) {
              languages[r.language] = (languages[r.language] || 0) + 1;
            }
          });
        }

        const originalRepos: GitHubRepo[] = Array.isArray(reposData)
          ? reposData
              .filter((r: any) => !r.fork)
              .map((r: any) => ({
                name: r.name,
                description: r.description || 'Repository on GitHub',
                stars: r.stargazers_count || 0,
                forks: r.forks_count || 0,
                language: r.language || 'Other',
                url: r.html_url,
                updatedAt: r.updated_at || ''
              }))
              .sort((a: GitHubRepo, b: GitHubRepo) => {
                if (b.stars !== a.stars) return b.stars - a.stars;
                return b.updatedAt.localeCompare(a.updatedAt);
              })
          : [];

        const computedStats: GitHubStats = {
          totalStars,
          totalForks,
          languages,
        };

        setUser(formattedUser);
        setRepos(originalRepos);
        setStats(computedStats);
        setContributions(contribData);
        setError(null);

        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            user: formattedUser,
            repos: originalRepos,
            stats: computedStats,
            contributions: contribData
          })
        );
        localStorage.setItem(CACHE_TIME_KEY, Date.now().toString());
      } catch (err: any) {
        setError(err.message || 'Unable to load live GitHub data right now.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { user, repos, stats, contributions, loading, error };
}
