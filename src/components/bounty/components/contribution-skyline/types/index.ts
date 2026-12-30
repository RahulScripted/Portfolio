import type { ReactNode } from "react";
import type { PALETTES } from "../data/constants";

export type RGB = [number, number, number];
export type Camera = { cs: number; sn: number; se: number; ce: number };

export type Day = { date: string; count: number; level?: number };
export type Cell = { date: string; count: number; level: number; week: number; day: number };
export type Grid = { cells: Cell[]; weeks: number; max: number };

export type Streak = { days: number; start: string | null; end: string | null };
export type Stats = {
  total: number;
  first: string | null;
  last: string | null;
  busiest: { count: number; date: string | null };
  longest: Streak;
  current: Streak;
};
export type MonthLabel = { week: number; label: string };
export type DateInput = number | string | Date;

export type PaletteInput = keyof typeof PALETTES | string[] | { light: string[]; dark: string[] };
export type View = "2d" | "3d";
export type Theme = { dark: boolean; swatches: string[]; accent: string };

export type StatBlock = { label: string; value: string; unit: string; sub: string };
export type StatProps = StatBlock & { accent: string; size: number; align: "stack" | "end" | "start" };

export type ContributionSkylineProps = {
  data?: Day[];
  endDate?: DateInput | null;
  view?: View;
  defaultView?: View;
  onViewChange?: (view: View) => void;
  palette?: PaletteInput;
  title?: ReactNode;
  unit?: string;
  unitPlural?: string;
  heightScale?: number;
  duration?: number;
  weekStart?: number;
  orbit?: boolean;
  showStats?: boolean;
  showLegend?: boolean;
  showToggle?: boolean;
  toolbar?: ReactNode;
  currentStreak?: Streak | null;
  footer?: ReactNode;
  locale?: string;
  seed?: number;
  onCellClick?: (cell: { date: string; count: number }) => void;
  className?: string;
};
