import { NUMERIC } from "../data/constants";
import type { Direction, Item, Slot } from "../types";

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const mod = (value: number, base: number) => ((value % base) + base) % base;
export const wrap = (offset: number) => mod(offset + 5, 10) - 5;

export const prefersReduced = () =>
  typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

export const stepBetween = (from: number, to: number, direction: Direction) => {
  const up = mod(to - from, 10);
  if (direction === "up") return up;
  if (direction === "down") return up === 0 ? 0 : up - 10;
  return up > 5 ? up - 10 : up;
};

export const createFormatter = (locale: string, options?: Intl.NumberFormatOptions) => {
  try {
    return new Intl.NumberFormat(locale, options);
  } catch {
    return new Intl.NumberFormat("en-US");
  }
};

export const digitsFor = (formatter: Intl.NumberFormat) => {
  const { locale, numberingSystem } = formatter.resolvedOptions();
  const plain = createFormatter(locale, { numberingSystem, useGrouping: false });
  return Array.from({ length: 10 }, (_, digit) => plain.format(digit));
};

export const slotsFor = (formatter: Intl.NumberFormat, digits: string[], value: number) => {
  const parts = formatter.formatToParts(value);
  let first = -1;
  let last = -1;
  let place = 0;
  parts.forEach((part, index) => {
    if (!NUMERIC.has(part.type)) return;
    if (first < 0) first = index;
    last = index;
    if (part.type === "integer") place += [...part.value].length;
  });
  let fraction = 0;
  const counts: Record<string, number> = {};
  const slots: Slot[] = [];
  parts.forEach((part, index) => {
    if (part.type === "integer" || part.type === "fraction") {
      [...part.value].forEach((char) => {
        const digit = Math.max(0, digits.indexOf(char));
        if (part.type === "integer") {
          place -= 1;
          slots.push({ key: `i${place}`, kind: "digit", digit, text: "", rank: -2 * place });
        } else {
          slots.push({ key: `f${fraction}`, kind: "digit", digit, text: "", rank: 1 + fraction });
          fraction += 1;
        }
      });
    } else if (part.type === "group") {
      slots.push({ key: `g${place}`, kind: "symbol", digit: 0, text: part.value, rank: 1 - 2 * place });
    } else if (part.type === "decimal") {
      slots.push({ key: "d", kind: "symbol", digit: 0, text: part.value, rank: 0.5 });
    } else {
      const before = first < 0 || index < first;
      const name = `${before ? "p" : "s"}-${part.type}`;
      counts[name] = (counts[name] || 0) + 1;
      slots.push({
        key: `${name}-${counts[name]}`,
        kind: "symbol",
        digit: 0,
        text: part.value,
        rank: before ? -10000 - (first - index) : 10000 + (index - last),
      });
    }
  });
  return slots;
};

export const makeItem = (slot: Slot, position: number, shown: number): Item => ({
  kind: slot.kind,
  rank: slot.rank,
  pos: position,
  vel: 0,
  target: position,
  shown,
  shownVel: 0,
  shownTarget: shown,
  wait: 0,
  exiting: false,
  natural: 0,
  el: null,
  numerals: null,
  strip: null,
  blur: null,
  filter: "",
  blurred: false,
});
