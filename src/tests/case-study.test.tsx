import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("next/image", () => ({
  default: ({ alt, src, className }: { alt: string; src: string | { src: string }; className?: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} src={typeof src === "string" ? src : src.src} className={className} />
  ),
}));

import DecisionsAccordion from "@/components/case-study/components/DecisionsAccordion";
import CaseStudy from "@/components/case-study";
import CaseStudies from "@/components/case-studies";
import { caseStudies } from "@/lib/caseStudies";

describe("case studies and detail view", () => {
  it("opens only one accordion item at a time and toggles closed on second click", async () => {
    const user = userEvent.setup();
    const items = [
      { question: "First question?", answer: "First answer." },
      { question: "Second question?", answer: "Second answer." },
    ];
    render(<DecisionsAccordion items={items} />);

    const first = screen.getByRole("button", { name: "First question?" });
    const second = screen.getByRole("button", { name: "Second question?" });

    expect(first.getAttribute("aria-expanded")).toBe("false");
    expect(second.getAttribute("aria-expanded")).toBe("false");

    await user.click(first);
    expect(first.getAttribute("aria-expanded")).toBe("true");
    expect(second.getAttribute("aria-expanded")).toBe("false");

    await user.click(second);
    expect(first.getAttribute("aria-expanded")).toBe("false");
    expect(second.getAttribute("aria-expanded")).toBe("true");

    await user.click(second);
    expect(second.getAttribute("aria-expanded")).toBe("false");
  });

  it("renders the Back to Case Studies link and omits Looking Back on detail pages", () => {
    const { container } = render(<CaseStudy index={0} />);
    const back = screen.getByRole("link", { name: /back to case studies/i });
    expect(back.getAttribute("href")).toBe("/case-studies");
    expect(container.textContent).not.toContain(caseStudies[0].sections.learn.description);
  });

  it("renders Case Studies as the h1 heading on the listing page", () => {
    render(<CaseStudies />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Case Studies");
  });
});
