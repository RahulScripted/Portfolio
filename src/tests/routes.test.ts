// @vitest-environment node
import { describe, expect, it } from "vitest";
import { caseStudies } from "@/lib/caseStudies";
// Smoke test against a running server: `npm run build && npm start`, then `SITE_URL=http://localhost:3000 npm test`.
const BASE = process.env.SITE_URL;
const ROUTES = ["/", "/about", "/case-studies", "/playground", "/contact", "/book-call", "/privacy", "/terms", ...caseStudies.map((c) => `/case-studies/${c.id}`)];
describe.skipIf(!BASE)("routes on a running server", () => {
  it.each(ROUTES)("%s renders", async (path) => {
    const res = await fetch(`${BASE}${path}`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain("Rahul Goswami");
    const cssUrls = [...new Set([...html.matchAll(/href="([^"]+\.css(?:\?[^"]*)?)"/g)].map((m) => m[1]))];
    expect(cssUrls.length).toBeGreaterThan(0);
    const sheets = await Promise.all(
      cssUrls.map(async (url) => {
        const sheet = await fetch(`${BASE}${url}`);
        expect(sheet.status).toBe(200);
        return sheet.text();
      }),
    );
    // The site's own classes must be in the stylesheets, not just Tailwind's reset or fonts.
    expect(sheets.join("\n")).toContain(".ca-grid");
  });
  it("unknown pages return 404", async () => {
    expect((await fetch(`${BASE}/definitely-missing`)).status).toBe(404);
  });
  it("old /case-study/:id links redirect", async () => {
    const res = await fetch(`${BASE}/case-study/${caseStudies[0].id}`, { redirect: "manual" });
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toContain(`/case-studies/${caseStudies[0].id}`);
  });
  it("sends a strict CSP with a fresh nonce on every request", async () => {
    const [a, b] = await Promise.all([fetch(`${BASE}/`), fetch(`${BASE}/`)]);
    const nonceOf = (csp: string | null) => csp?.match(/'nonce-([^']+)'/)?.[1];
    const csp = a.headers.get("content-security-policy");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'/);
    const nonce = nonceOf(csp);
    expect(nonce).toBeTruthy();
    expect(nonce).not.toBe(nonceOf(b.headers.get("content-security-policy")));
    // Every executable inline script on the page carries that nonce.
    const html = await a.text();
    const scripts = [...html.matchAll(/<script(?![^>]*type="application\/ld\+json")([^>]*)>/g)].map((m) => m[1]);
    expect(scripts.length).toBeGreaterThan(0);
    for (const attrs of scripts) expect(attrs).toContain(`nonce="${nonce}"`);
    expect(a.headers.get("x-frame-options")).toBe("DENY");
  });
  it("serves the generated share image", async () => {
    const res = await fetch(`${BASE}/opengraph-image`);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("image/png");
  });
});
