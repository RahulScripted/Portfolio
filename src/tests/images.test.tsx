import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { featuredProjects } from "@/components/featured-works/components/project-folders/data/projects";
import { caseStudies } from "@/lib/caseStudies";
import Cover from "@/utilities/Cover";

describe("images", () => {
  it("every featured project and case study has a real image", () => {
    for (const p of featuredProjects) {
      expect(p.image).toBeTruthy();
    }
    for (const s of caseStudies) {
      expect(s.image).toBeTruthy();
    }
  });

  it("Cover renders a lettered fallback when no image is given", () => {
    const { container } = render(<Cover title="Demo" caption="Category" />);
    expect(screen.getByRole("img", { name: "Demo cover" })).toBeTruthy();
    expect(container.textContent).not.toMatch(/add your image/i);
  });
});
