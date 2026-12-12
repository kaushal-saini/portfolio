export interface GitHubRepoSummary {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
  topics: string[];
}

export interface GitHubProfileData {
  status: "live" | "unavailable";
  fetchedAt: string;
  publicReposCount: number | null;
  followers: number | null;
  following: number | null;
  repos: GitHubRepoSummary[];
}

// Excluded per user request: old portfolio repo & pure OsdagBridge fork
const EXCLUDED_REPOS = new Set(["portfolio", "OsdagBridge", "Kaushal-Saini"]);

export async function fetchGitHubProfileData(): Promise<GitHubProfileData> {
  const fetchedAt = new Date().toISOString();

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "kaushal-saini-portfolio",
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : {}),
    };

    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/kaushal-saini", {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/kaushal-saini/repos?per_page=100&sort=pushed", {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return {
        status: "unavailable",
        fetchedAt,
        publicReposCount: null,
        followers: null,
        following: null,
        repos: [],
      };
    }

    const userJson = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
      following?: number;
    };

    const reposJson = (await reposRes.json()) as GitHubRepoSummary[];

    const filteredRepos = reposJson
      .filter((repo) => !EXCLUDED_REPOS.has(repo.name) && !repo.fork)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        html_url: repo.html_url,
        homepage: repo.homepage,
        description: repo.description,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        fork: repo.fork,
        pushed_at: repo.pushed_at,
        topics: Array.isArray(repo.topics) ? repo.topics : [],
      }));

    return {
      status: "live",
      fetchedAt,
      publicReposCount:
        typeof userJson.public_repos === "number" ? userJson.public_repos : null,
      followers: typeof userJson.followers === "number" ? userJson.followers : null,
      following: typeof userJson.following === "number" ? userJson.following : null,
      repos: filteredRepos,
    };
  } catch {
    return {
      status: "unavailable",
      fetchedAt,
      publicReposCount: null,
      followers: null,
      following: null,
      repos: [],
    };
  }
}
