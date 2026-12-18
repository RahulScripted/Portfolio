import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { caseStudies } from "@/lib/caseStudies";
import { CARDS } from "@/components/playground/data/cards";
import Cover from "@/utilities/Cover";
describe("images", () => {
  it("every playground card has a real image and alt text", () => {
    for (const c of CARDS) {
      expect(c.src).toBeTruthy();
      expect(c.alt.length).toBeGreaterThan(5);
    }
  });
  it("case studies without a screenshot get a lettered cover, never 'Add your image'", () => {
    const study = caseStudies.find((c) => !c.image)!;
    const { container } = render(<Cover title={study.shortTitle} caption={study.category} />);
    expect(screen.getByRole("img", { name: `${study.shortTitle} cover` })).toBeTruthy();
    expect(container.textContent).not.toMatch(/add your image/i);
  });
});
