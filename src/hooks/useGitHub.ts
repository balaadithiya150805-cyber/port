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
  topics: string[];
}

export interface GitHubStats {
  totalStars: number;
  totalForks: number;
  languages: { [key: string]: number };
}

const USERNAME = 'balaadithiya150805-cyber';

// Comprehensive mock data for offline/rate-limit fallback
const MOCK_USER: GitHubUser = {
  name: "Bala Adithiya",
  bio: "Cloud Computing Enthusiast | Machine Learning Engineer | Full Stack Developer",
  followers: 18,
  public_repos: 12,
  avatar_url: "https://avatars.githubusercontent.com/u/144670000?v=4",
  html_url: `https://github.com/${USERNAME}`,
};

const MOCK_REPOS: GitHubRepo[] = [
  {
    name: "Cloud-Autopilot-System",
    description: "AI-powered cloud cost optimization platform. Cost prediction, monitoring, and anomaly detection.",
    stars: 24,
    forks: 8,
    language: "Python",
    url: `https://github.com/${USERNAME}/Cloud-Autopilot-System`,
    topics: ["fastapi", "react", "postgresql", "python", "aws", "cloud-cost-optimization", "machine-learning"]
  },
  {
    name: "PITS-NAS",
    description: "Private cloud storage system featuring Role-Based Authentication and Encrypted Storage on a Debian Server.",
    stars: 15,
    forks: 3,
    language: "PHP",
    url: `https://github.com/${USERNAME}/PITS-NAS`,
    topics: ["php", "debian", "cloud-storage", "encryption", "nas"]
  },
  {
    name: "FraudShield",
    description: "Machine learning fraud detection system built using Python, XGBoost, and FastAPI with a prediction dashboard.",
    stars: 18,
    forks: 5,
    language: "Python",
    url: `https://github.com/${USERNAME}/FraudShield`,
    topics: ["python", "xgboost", "fastapi", "machine-learning", "fraud-detection", "anomaly-detection"]
  },
  {
    name: "Fusion-Notes",
    description: "Smart note management application with rich markdown support, tags, search and auto-saving capabilities.",
    stars: 12,
    forks: 2,
    language: "TypeScript",
    url: `https://github.com/${USERNAME}/Fusion-Notes`,
    topics: ["react", "typescript", "tailwind-css", "notes-app"]
  },
  {
    name: "DealDrop-Plus",
    description: "Hyperlocal e-commerce application targeting small vendors and deals with location-based discount sharing.",
    stars: 14,
    forks: 4,
    language: "JavaScript",
    url: `https://github.com/${USERNAME}/DealDrop-Plus`,
    topics: ["react", "vite", "tailwind-css", "geolocation", "ecommerce"]
  }
];

export function useGitHub() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [stats, setStats] = useState<GitHubStats>({ totalStars: 0, totalForks: 0, languages: {} });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        // Check localStorage Cache first to avoid hitting rate limits
        const cachedData = localStorage.getItem('github_portfolio_cache');
        const cachedTime = localStorage.getItem('github_portfolio_cache_time');
        
        // Cache valid for 3 hours
        if (cachedData && cachedTime && Date.now() - parseInt(cachedTime) < 3 * 60 * 60 * 1000) {
          const parsed = JSON.parse(cachedData);
          setUser(parsed.user);
          setRepos(parsed.repos);
          setStats(parsed.stats);
          setLoading(false);
          return;
        }

        // Fetch User profile
        const userRes = await fetch(`https://api.github.com/users/${USERNAME}`);
        if (!userRes.ok) throw new Error('Failed to fetch user info');
        const userData = await userRes.json();

        // Fetch repositories
        const reposRes = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`);
        if (!reposRes.ok) throw new Error('Failed to fetch repositories');
        const reposData = await reposRes.json();

        // Process data
        const formattedUser: GitHubUser = {
          name: userData.name || MOCK_USER.name,
          bio: userData.bio || MOCK_USER.bio,
          followers: userData.followers,
          public_repos: userData.public_repos,
          avatar_url: userData.avatar_url || MOCK_USER.avatar_url,
          html_url: userData.html_url || MOCK_USER.html_url,
        };

        // Standardize list of repos, filter fork repos to show original work, then map
        const activeRepos = reposData
          .filter((r: any) => !r.fork)
          .map((r: any) => ({
            name: r.name,
            description: r.description || "No description provided.",
            stars: r.stargazers_count,
            forks: r.forks_count,
            language: r.language || "TypeScript",
            url: r.html_url,
            topics: r.topics || [],
          }));

        // Merging user's core portfolio repos if they aren't on GitHub yet to make sure they display
        MOCK_REPOS.forEach(mockRepo => {
          if (!activeRepos.some((r: any) => r.name.toLowerCase() === mockRepo.name.toLowerCase())) {
            activeRepos.push(mockRepo);
          }
        });

        // Compute overall statistics
        let totalStars = 0;
        let totalForks = 0;
        const languages: { [key: string]: number } = {};

        activeRepos.forEach((r: any) => {
          totalStars += r.stars;
          totalForks += r.forks;
          if (r.language) {
            languages[r.language] = (languages[r.language] || 0) + 1;
          }
        });

        const computedStats: GitHubStats = {
          totalStars,
          totalForks,
          languages,
        };

        // Update states
        setUser(formattedUser);
        setRepos(activeRepos.sort((a: any, b: any) => b.stars - a.stars)); // Sort by stars
        setStats(computedStats);

        // Save to cache
        const cachePayload = { user: formattedUser, repos: activeRepos, stats: computedStats };
        localStorage.setItem('github_portfolio_cache', JSON.stringify(cachePayload));
        localStorage.setItem('github_portfolio_cache_time', Date.now().toString());
        
        setError(null);
      } catch (err: any) {
        console.warn("GitHub API error, using Mock fallback data: ", err.message);
        
        // Fallback calculation for mock statistics
        let totalStars = 0;
        let totalForks = 0;
        const languages: { [key: string]: number } = {};

        MOCK_REPOS.forEach((r) => {
          totalStars += r.stars;
          totalForks += r.forks;
          if (r.language) {
            languages[r.language] = (languages[r.language] || 0) + 1;
          }
        });

        setUser(MOCK_USER);
        setRepos(MOCK_REPOS);
        setStats({ totalStars, totalForks, languages });
        setError(err.message || 'API rate limit exceeded');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { user, repos, stats, loading, error };
}
