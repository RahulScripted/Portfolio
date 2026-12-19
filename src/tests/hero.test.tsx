import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "@/components/hero";
import Preloader from "@/ui/preloader";
describe("hero", () => {
  it("shows the name, role and city", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("I build");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Rahul Goswami");
    expect(screen.getAllByText("Frontend Engineer").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Mumbai").length).toBeGreaterThan(0);
  });
  it("shows availability and keeps the preloader separate", () => {
    const { container } = render(
      <>
        <Preloader />
        <Hero />
      </>,
    );
    expect(container.textContent?.toLowerCase()).toContain("open to new opportunities");
  });
  it("has a draggable lens beside the name box", () => {
    const { container } = render(<Hero />);
    const lens = container.querySelector(".cursor-grab");
    expect(lens).not.toBeNull();
    expect(lens?.parentElement?.querySelector("h2")).not.toBeNull();
  });
  it("animates the eye accent and flower without transforming their inline icons", () => {
    const { container } = render(<Hero />);
    const icons = container.querySelectorAll("h1 svg");
    const animatedGroups = container.querySelectorAll("h1 svg > .ca-spin-slow");
    expect(icons).toHaveLength(2);
    expect(animatedGroups).toHaveLength(2);
    expect(icons[0].classList.contains("ca-spin-slow")).toBe(false);
    expect(icons[1].classList.contains("ca-spin-slow")).toBe(false);
    expect(animatedGroups[0].querySelector("circle")).not.toBeNull();
    expect(animatedGroups[1].querySelectorAll("ellipse")).toHaveLength(6);
  });
});
