import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FlipLink, FlipText } from "@/components/ui/flip-links";

describe("flip links", () => {
  it("renders staggered letter spans with accessible sr-only label and aria-hidden visual layers", () => {
    const { container } = render(<FlipText>About</FlipText>);
    const root = container.querySelector(":scope > span")!;
    const srOnly = root.querySelector(".sr-only");
    const layers = root.querySelectorAll<HTMLSpanElement>(':scope > span[aria-hidden="true"]');

    expect(srOnly?.textContent).toBe("About");
    expect(layers).toHaveLength(2);
    expect(layers[0].querySelectorAll("span")).toHaveLength(5);
    expect(layers[1].querySelectorAll("span")[2].style.transitionDelay).toBe("50ms");
  });

  it("renders internal links with group hover classes", () => {
    const { container } = render(<FlipLink href="/about">Case Study</FlipLink>);
    const link = container.querySelector("a");

    expect(link?.getAttribute("href")).toBe("/about");
    expect(link?.className).toContain("group");
    expect(link?.textContent).toContain("Case\u00A0Study");
  });

  it("opens external http links safely in a new tab", () => {
    const { container } = render(<FlipLink href="https://github.com/RahulScripted">GitHub</FlipLink>);
    const link = container.querySelector("a");

    expect(link?.getAttribute("target")).toBe("_blank");
    expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
