import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "@/components/hero";
import Preloader from "@/ui/preloader";
describe("hero", () => {
  it("shows the name, role and city", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("I build");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Rahul Goswami");
    expect(screen.getAllByText("Software Engineer").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Mumbai").length).toBeGreaterThan(0);
  });
  it("shows the download resume CTA and keeps the preloader separate", () => {
    const { container } = render(
      <>
        <Preloader />
        <Hero />
      </>,
    );
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy();
    expect(container.textContent?.toLowerCase()).toContain("download resume");
    expect(screen.getByRole("status", { name: "Loading" }).className).not.toContain("ca-grid");
  });
  it("renders the drag lens hidden over the name box until hovered", () => {
    const { container } = render(<Hero />);
    const lens = container.querySelector<HTMLElement>(".drag-lens");
    expect(lens).not.toBeNull();
    expect(lens?.style.opacity).toBe("0");
    expect(lens?.parentElement?.querySelector("h2")).not.toBeNull();
    expect(lens?.querySelectorAll(".bg-ca-ink")).toHaveLength(4);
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
