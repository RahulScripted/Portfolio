import { describe, expect, it } from "vitest";
import { caseStudies } from "@/lib/caseStudies";
import { DEFAULT_TITLE, metaFor, pageMeta } from "@/lib/seo";
describe("metaFor", () => {
  it("gives each static page its own title", () => {
    expect(metaFor("/about").title).toContain("About");
    expect(metaFor("/contact/").path).toBe("/contact");
  });
  it("uses the case study title on detail pages", () => {
    const c = caseStudies[0];
    expect(metaFor(`/case-studies/${c.id}`).title).toBe(`${c.title} — Rahul Goswami`);
  });
  it("falls back to the default for unknown paths", () => {
    expect(metaFor("/nope").title).toBe(DEFAULT_TITLE);
  });
  it("sets a canonical path", () => {
    expect(pageMeta("/about").alternates?.canonical).toBe("/about");
  });
});
