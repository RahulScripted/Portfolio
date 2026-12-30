import { describe, expect, it } from "vitest";
import { fillRecentDays, levelFor, yearsSince } from "@/lib/github";
describe("github stats", () => {
  it("maps commit counts to heat levels", () => {
    expect([0, 1, 4, 7, 11].map(levelFor)).toEqual([0, 1, 2, 3, 4]);
  });
  it("fills missing days up to today from push events", () => {
    const days = [{ date: "2026-12-15", count: 2, level: 1 }];
    const events = [
      { type: "PushEvent", created_at: "2026-12-17T10:00:00Z", payload: { commits: [1, 2, 3, 4] } },
      { type: "WatchEvent", created_at: "2026-12-17T11:00:00Z" },
      { type: "PushEvent", created_at: "2026-12-14T10:00:00Z" },
    ];
    expect(fillRecentDays(days, events, "2026-12-18")).toEqual([
      days[0],
      { date: "2026-12-16", count: 0, level: 0 },
      { date: "2026-12-17", count: 4, level: 2 },
      { date: "2026-12-18", count: 0, level: 0 },
    ]);
  });
  it("leaves up-to-date data alone", () => {
    const days = [{ date: "2026-12-18", count: 1, level: 1 }];
    expect(fillRecentDays(days, [], "2026-12-18")).toBe(days);
  });
  it("lists years newest first", () => {
    expect(yearsSince("2024-03-01T00:00:00Z", [], new Date("2026-06-01"))).toEqual(["2026", "2025", "2024"]);
  });
});
