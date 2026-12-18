import { describe, expect, it } from "vitest";
import { ZOOM, clampZoom } from "@/components/playground/data/cards";
describe("playground zoom", () => {
  it("stays within the allowed range", () => {
    expect(clampZoom(9)).toBe(ZOOM.max);
    expect(clampZoom(0.1)).toBe(ZOOM.min);
    expect(clampZoom(1 + 0.2)).toBe(1.2);
  });
});
