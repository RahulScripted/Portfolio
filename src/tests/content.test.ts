import { describe, expect, it } from "vitest";
import { careerEntries } from "@/lib/career";
import { caseStudies } from "@/lib/caseStudies";
import { educationEntries } from "@/lib/education";
import { TECH_CATEGORIES, folderIcons } from "@/lib/stack";
describe("site content", () => {
  it("case study ids are unique and URL-safe", () => {
    const ids = caseStudies.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });
  it("every case study has all sections filled in", () => {
    for (const c of caseStudies) {
      expect(c.title && c.shortTitle && c.description).toBeTruthy();
      expect(c.sections.investigate.findings.length).toBeGreaterThan(0);
      expect(c.sections.decide.options.some((o) => o.status === "selected")).toBe(true);
      expect(c.sections.result.metrics.length).toBeGreaterThan(0);
    }
  });
  it("about page has a job and a degree to show", () => {
    expect(careerEntries[0].contributions.length).toBeGreaterThan(0);
    expect(educationEntries[0].highlights.length).toBeGreaterThan(0);
  });
  it("every tech folder shows at least one logo", () => {
    for (const { title, tools } of TECH_CATEGORIES) expect(folderIcons(tools).length, title).toBeGreaterThan(0);
  });
  it("uses the requested technology groups", () => {
    expect(TECH_CATEGORIES.map(({ title }) => title)).toEqual([
      "Frontend Development",
      "State Management & UI",
      "Real-Time & API Integration",
      "Backend & Databases",
      "Testing & Quality",
      "DevOps & Tools",
      "Security & AI Integration",
    ]);
  });
});
