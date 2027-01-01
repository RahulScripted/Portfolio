import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePathname } from "next/navigation";
import Header from "@/ui/header";
import { isActive } from "@/ui/header/data/nav";
describe("header", () => {
  it("marks only the current page as active", () => {
    vi.mocked(usePathname).mockReturnValue("/case-studies/ai-powered-saas");
    render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const current = nav.querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0]).toBe(screen.getByRole("link", { name: "Case Study" }));
  });
  it("uses a house icon and active indicator for Home", () => {
    vi.mocked(usePathname).mockReturnValue("/");
    const { container } = render(<Header />);
    const home = screen.getByRole("link", { name: "Home" });

    expect(home.querySelector("svg path")?.getAttribute("d")).toContain("M3 10.5");
    expect(home.querySelector("[data-nav-indicator]")).not.toBeNull();
    expect(container.querySelectorAll("[data-nav-indicator]")).toHaveLength(1);
  });
  it("moves the active indicator with the current route", () => {
    vi.mocked(usePathname).mockReturnValue("/");
    const { rerender } = render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const home = screen.getByRole("link", { name: "Home" });

    expect(nav.querySelector("[data-nav-indicator]")?.parentElement).toBe(home);

    vi.mocked(usePathname).mockReturnValue("/about");
    rerender(<Header />);

    expect(nav.querySelectorAll("[data-nav-indicator]")).toHaveLength(1);
    expect(nav.querySelector("[data-nav-indicator]")?.parentElement).toBe(
      screen.getByRole("link", { name: "About" }),
    );
  });
  it("shows the RG mark in the home link", () => {
    render(<Header />);
    const homeLink = screen.getByRole("link", { name: "Rahul Goswami" });
    const logo = homeLink.querySelector("svg");
    expect(logo?.querySelector("text")?.textContent).toBe("RG");
    expect(logo?.querySelector("rect")).not.toBeNull();
    expect(logo?.querySelector("circle")).toBeNull();
    expect(logo?.getAttribute("class")).toContain("w-9");
  });
  it("opens the mobile menu", async () => {
    vi.mocked(usePathname).mockReturnValue("/");
    render(<Header />);
    expect(screen.queryByRole("navigation", { name: "Mobile" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeTruthy();
  });
  it("home only matches the root path", () => {
    expect(isActive("/about", "/")).toBe(false);
    expect(isActive("/", "/")).toBe(true);
    expect(isActive("/about", "/about")).toBe(true);
  });
});
