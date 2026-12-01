// Public repos tagged `portfolio` on GitHub, fetched at build time.
// To add a project: add the `portfolio` topic (plus a category topic, e.g. `security`) on GitHub, then redeploy.

export const GITHUB_USER = 'kannan983';
const CATEGORIES = ['security', '3d-printing', 'electronics', 'python', 'ai', 'devops'];

export type Repo = {
  name: string;
  description: string;
  url: string;
  homepage?: string;
  language?: string;
  topics: string[];
  category?: string;
  pushedAt: Date;
};

let cache: Promise<Repo[]> | undefined;

export function getPortfolioRepos(): Promise<Repo[]> {
  cache ??= load().then((repos) => {
    if (repos.length === 0) cache = undefined; // don't cache a failed fetch in dev
    return repos;
  });
  return cache;
}

async function load(): Promise<Repo[]> {
  try {
    const data: any[] = [];
    // 100 repos per page; stop at the first short page (5 pages = 500 repos max).
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&page=${page}`, {
        headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'pfolio-build' },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return [];
      const batch: any[] = await res.json();
      data.push(...batch);
      if (batch.length < 100) break;
    }
    return data
      .filter((r) => !r.fork && !r.private && r.topics?.includes('portfolio'))
      .map((r) => ({
        name: r.name,
        description: r.description ?? '',
        url: r.html_url,
        homepage: r.homepage || undefined,
        language: r.language ?? undefined,
        topics: r.topics.filter((t: string) => t !== 'portfolio' && !CATEGORIES.includes(t)),
        category: r.topics.find((t: string) => CATEGORIES.includes(t)),
        pushedAt: new Date(r.pushed_at),
      }));
  } catch {
    return []; // GitHub unreachable at build: only the written project pages show
  }
}
