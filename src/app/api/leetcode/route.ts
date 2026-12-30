const USERNAME = "RahulScripted";
const QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      profile { ranking }
      submitStats { acSubmissionNum { difficulty count } }
    }
    userContestRanking(username: $username) {
      rating
      globalRanking
      attendedContestsCount
    }
  }
`;
type LeetCodeData = {
  matchedUser: { profile: { ranking: number }; submitStats: { acSubmissionNum: { difficulty: string; count: number }[] } };
  userContestRanking: { rating: number; globalRanking: number; attendedContestsCount: number } | null;
};
const CACHE = { "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400" };
export async function GET() {
  try {
    const r = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { username: USERNAME } }),
      signal: AbortSignal.timeout(8000),
    });
    const { data } = (await r.json()) as { data: LeetCodeData };
    const stats = data.matchedUser.submitStats.acSubmissionNum;
    const count = (d: string) => stats.find((s) => s.difficulty === d)?.count ?? 0;
    return Response.json(
      {
        rating: Math.round(data.userContestRanking?.rating ?? 0),
        globalRank: data.userContestRanking?.globalRanking ?? 0,
        contests: data.userContestRanking?.attendedContestsCount ?? 0,
        profileRank: data.matchedUser.profile.ranking,
        easy: count("Easy"),
        medium: count("Medium"),
        hard: count("Hard"),
        total: count("All"),
      },
      { headers: CACHE },
    );
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Could not load stats" }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
