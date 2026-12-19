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
    const current = screen.getByRole("navigation", { name: "Primary" }).querySelectorAll('[aria-current="page"]');
    expect([...current].map((a) => a.textContent)).toEqual(["Case Study"]);
  });
  it("shows the RG mark in the home link", () => {
    render(<Header />);
    const homeLink = screen.getByRole("link", { name: "Rahul Goswami" });
    expect(homeLink.querySelector("svg text")?.textContent).toBe("RG");
  });
  it("opens the mobile menu", async () => {
    vi.mocked(usePathname).mockReturnValue("/");
    render(<Header />);
    expect(screen.queryByRole("navigation", { name: "Mobile" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Toggle menu" }));
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeTruthy();
  });
  it("home only matches the root path", () => {
    expect(isActive("/about", "/")).toBe(false);
    expect(isActive("/", "/")).toBe(true);
    expect(isActive("/about", "/about")).toBe(true);
  });
});
