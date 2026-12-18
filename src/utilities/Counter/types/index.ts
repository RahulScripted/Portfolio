import type { CSSProperties, ReactNode } from "react";

export type Direction = "auto" | "up" | "down" | "shortest";

export interface CounterProps {
  value?: number | string;
  locale?: string;
  format?: Intl.NumberFormatOptions;
  decimals?: number;
  minDigits?: number;
  prefix?: ReactNode;
  suffix?: ReactNode;
  direction?: Direction;
  duration?: number;
  bounce?: number;
  stagger?: number;
  motionBlur?: boolean;
  intro?: boolean;
  fade?: number;
  fontSize?: number | string;
  fontWeight?: CSSProperties["fontWeight"];
  textColor?: string;
  gap?: number;
  padding?: number;
  tabular?: boolean;
  digitStyle?: CSSProperties;
  className?: string;
  style?: CSSProperties;
}

export interface Slot {
  key: string;
  kind: "digit" | "symbol";
  digit: number;
  text: string;
  rank: number;
}

export type ListSlot = Slot & { start: number };

export interface Item {
  kind: Slot["kind"];
  rank: number;
  pos: number;
  vel: number;
  target: number;
  shown: number;
  shownVel: number;
  shownTarget: number;
  wait: number;
  exiting: boolean;
  natural: number;
  el: HTMLElement | null;
  numerals: HTMLElement[] | null;
  strip: HTMLElement | null;
  blur: SVGFEGaussianBlurElement | null;
  filter: string;
  blurred: boolean;
}

export interface Engine {
  items: Map<string, Item>;
  raf: number;
  last: number;
  ready: boolean;
  value: number;
  widths: number[];
  em: number;
}

export interface Settings {
  direction: Direction;
  duration: number;
  bounce: number;
  stagger: number;
  motionBlur: boolean;
  tabular: boolean;
}
