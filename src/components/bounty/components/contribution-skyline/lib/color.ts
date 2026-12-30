import { PALETTES } from "../data/constants";
import type { PaletteInput, RGB } from "../types";

export const resolvePalette = (p: PaletteInput | undefined, dark: boolean): string[] => {
  const mode = dark ? "dark" : "light";
  const base = PALETTES.site[mode];
  const pick = Array.isArray(p) ? p : typeof p === "object" ? p[mode] : PALETTES[p ?? "site"] ? PALETTES[p ?? "site"][mode] : base;
  return [0, 1, 2, 3].map((i) => pick[i] ?? pick[pick.length - 1] ?? base[i]);
};

let probe: CanvasRenderingContext2D | null = null;
export const toRGB = (color: string, fallback: RGB): RGB => {
  if (!probe) {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    probe = c.getContext("2d", { willReadFrequently: true });
  }
  if (!probe) return fallback;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "rgba(0,0,0,0)";
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  if (d[3] < 8) return fallback;
  return [d[0], d[1], d[2]];
};

export const rgbString = (r: number, g: number, b: number) => "rgb(" + Math.round(r) + "," + Math.round(g) + "," + Math.round(b) + ")";
