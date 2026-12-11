export type Repo = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
};

const USER = "Vishal-star24";

/**
 * Snapshot of the public, non-fork repos, used if the GitHub API is
 * unreachable (rate limit, offline build). Captured from the profile page.
 */
const FALLBACK: Repo[] = [
  {
    name: "Museum-Website",
    description: "Responsive Museum Website using HTML and CSS",
    url: `https://github.com/${USER}/Museum-Website`,
    language: "CSS",
    stars: 0,
    forks: 0,
    pushedAt: "2026-11-06",
  },
  {
    name: "DSA-JavaScript",
    description:
      "My Data Structures and Algorithms (DSA) practice in JavaScript, featuring problem-solving approaches, optimized solutions, and LeetCode questions.",
    url: `https://github.com/${USER}/DSA-JavaScript`,
    language: "JavaScript",
    stars: 0,
    forks: 0,
    pushedAt: "2026-10-27",
  },
  {
    name: "Akshat-Udyam",
    description: null,
    url: `https://github.com/${USER}/Akshat-Udyam`,
    language: "TypeScript",
    stars: 0,
    forks: 2,
    pushedAt: "2025-04-28",
  },
  {
    name: "ds_Vishal",
    description: null,
    url: `https://github.com/${USER}/ds_Vishal`,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    pushedAt: "2025-07-10",
  },
];

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

/**
 * Public repos he owns (forks and archived ones excluded), best first:
 * stars, then repos that have a description, then most recently pushed.
 * Revalidated hourly. Set GITHUB_TOKEN to lift the anonymous rate limit.
 */
export async function getRepos(limit = 6): Promise<Repo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=100&type=owner&sort=pushed`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    const data = (await res.json()) as ApiRepo[];
    const repos = data
      .filter((r) => !r.fork && !r.archived)
      .map<Repo>((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        pushedAt: r.pushed_at,
      }))
      .sort(
        (a, b) =>
          b.stars - a.stars ||
          Number(!!b.description) - Number(!!a.description) ||
          b.pushedAt.localeCompare(a.pushedAt),
      );
    return repos.length ? repos.slice(0, limit) : FALLBACK.slice(0, limit);
  } catch {
    return FALLBACK.slice(0, limit);
  }
}
