import { fillRecentDays, yearsSince, type Day, type GhEvent } from "@/lib/github";
const USERNAME = "RahulScripted";
const CACHE = { "Cache-Control": "s-maxage=900, stale-while-revalidate=1800" };
export async function GET(req: Request) {
  const rawYear = new URL(req.url).searchParams.get("year") ?? "";
  // Only a 4-digit year reaches the upstream URL.
  const isYear = /^\d{4}$/.test(rawYear);
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
  };
  try {
    const [userRes, reposRes, contribRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, { headers, signal: AbortSignal.timeout(8000) }),
      fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`, { headers, signal: AbortSignal.timeout(8000) }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${isYear ? rawYear : "last"}`, { signal: AbortSignal.timeout(8000) }),
      fetch(`https://api.github.com/users/${USERNAME}/events?per_page=100`, { headers, signal: AbortSignal.timeout(8000) }),
    ]);
    const user = (await userRes.json()) as { followers?: number; public_repos?: number; created_at?: string };
    const repos = (await reposRes.json()) as unknown;
    const contrib = (await contribRes.json()) as { total?: Record<string, number>; contributions?: Day[] };
    const events = (await eventsRes.json()) as unknown;
    const repoList = Array.isArray(repos) ? (repos as { stargazers_count: number; language: string | null }[]) : [];
    let days = contrib.contributions ?? [];
    if (!isYear && Array.isArray(events)) days = fillRecentDays(days, events as GhEvent[], new Date().toISOString().split("T")[0]);
    return Response.json(
      {
        followers: user.followers ?? 0,
        publicRepos: user.public_repos ?? 0,
        totalStars: repoList.reduce((s, r) => s + r.stargazers_count, 0),
        languages: [...new Set(repoList.map((r) => r.language).filter(Boolean))],
        contributions: contrib.total ?? {},
        weeks: days,
        year: isYear ? rawYear : "last",
        years: yearsSince(user.created_at, days),
      },
      { headers: CACHE },
    );
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Could not load stats" }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
