import { stackEntries } from "./index.js";

const palette = ["#16140f", "#a6382c", "#d8cdb2", "#6b6459", "#c8f24e"];

// Module-level so the array identity is stable between renders.
export const skillTags = stackEntries.map((entry, i) => ({
  id: entry.code,
  label: entry.name,
  color: palette[i % palette.length],
}));
