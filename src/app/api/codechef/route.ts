import * as cheerio from "cheerio";
const USERNAME = "explosion_king";
const CACHE = { "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400" };
export async function GET() {
  try {
    const r = await fetch(`https://www.codechef.com/users/${USERNAME}`, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(8000),
    });
    const $ = cheerio.load(await r.text());
    const rating = parseInt($(".rating-number").first().text().trim()) || 0;
    const stars = $(".rating-star span").length || 0;
    const globalRankText = $(".rating-ranks ul li:first-child strong").first().text().trim();
    const globalRank = parseInt(globalRankText) || globalRankText || "Inactive";
    let solved = 0;
    $("h3").each((_, el) => {
      const m = $(el).text().match(/Total Problems Solved:\s*(\d+)/);
      if (m) solved = parseInt(m[1]);
    });
    const contests = $(".rating-data-section.problems-solved .content").length || 0;
    return Response.json({ rating, stars, globalRank, solved, contests, username: USERNAME }, { headers: CACHE });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Could not load stats" }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
