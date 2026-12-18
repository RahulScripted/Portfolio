import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "@/components/hero";
import Preloader from "@/ui/preloader";
describe("hero", () => {
  it("shows the name, role and city", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Rahul Goswami");
    expect(screen.getAllByText("Frontend Engineer").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Mumbai").length).toBeGreaterThan(0);
  });
  it("no longer says 'open to new opportunities' in the hero or preloader", () => {
    const { container } = render(
      <>
        <Preloader />
        <Hero />
      </>,
    );
    expect(container.textContent?.toLowerCase()).not.toContain("opportunit");
  });
  it("has a draggable lens that covers the whole name box", () => {
    const { container } = render(<Hero />);
    const lens = container.querySelector(".cursor-grab");
    expect(lens).not.toBeNull();
    expect(lens?.parentElement?.querySelector("h1")).not.toBeNull();
  });
});
