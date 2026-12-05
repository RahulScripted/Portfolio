import { TOOL_ICONS } from "./index.js";

const palette = ["#16140f", "#a6382c", "#d8cdb2", "#6b6459", "#c8f24e"];

// Module-level so the array identity is stable between renders.
export const skillTags = Object.keys(TOOL_ICONS).map((label, i) => ({
  id: label,
  label,
  color: palette[i % palette.length],
}));
