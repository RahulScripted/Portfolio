import type { RGB } from "../types";

export const DAY_MS = 86400000;
export const WAVE = 0.42;
export const YAW_3D = Math.PI / 4;
export const ELEV_3D = (34 * Math.PI) / 180;
export const YAW_RANGE = [(8 * Math.PI) / 180, (82 * Math.PI) / 180] as const;
export const ELEV_RANGE = [(18 * Math.PI) / 180, (62 * Math.PI) / 180] as const;

export const FG_FALLBACK: RGB = [25, 21, 16];
export const BG_FALLBACK: RGB = [253, 253, 251];

export const MUTED = "#857B69";
export const THEME_BG = "#FDFDFB";
export const THEME_FG = "#191510";
export const THEME_BORDER = "#ECE3D1";
export const EMPTY_SWATCH = "#F1EBDF";

export const PALETTES = {
  // Site palette: soft yellow → yellow → orange → pink → blue as activity rises.
  site: {
    light: ["#F3E2AD", "#F7C948", "#FF6A35", "#FF4D8D", "#2B57D6"],
    dark: ["#3b3420", "#a8862c", "#FF6A35", "#FF4D8D", "#6f8fe8"],
  },
};
