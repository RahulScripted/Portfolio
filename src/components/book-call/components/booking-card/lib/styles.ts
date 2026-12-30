import type { CSSProperties } from "react";

export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export const SLOT_GRID = "grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-3";

export const PICKED =
  "cursor-pointer bg-[color-mix(in_oklab,var(--illos-accent)_14%,var(--card))] text-foreground shadow-[inset_0_0_0_1.5px_var(--illos-accent)]";

export const FIELD =
  "h-10 w-full rounded-[10px] bg-transparent px-3 text-sm text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_14%,transparent)] outline-none placeholder:text-muted-foreground aria-[invalid=true]:shadow-[inset_0_0_0_1.5px_var(--destructive)]";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.2 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const mix = (c: string, p: number) => `color-mix(in oklab, ${c} ${p}%, var(--card))`;

export const WELL: CSSProperties = {
  backgroundImage: [
    GRAIN,
    `radial-gradient(65% 70% at 88% 10%, ${mix("var(--illos-accent)", 36)}, transparent 72%)`,
    `radial-gradient(55% 60% at 8% 96%, ${mix("var(--illos-accent)", 24)}, transparent 70%)`,
    `radial-gradient(50% 55% at 18% 14%, var(--card), transparent 72%)`,
    `linear-gradient(200deg, ${mix("var(--illos-accent)", 16)}, ${mix("var(--illos-accent)", 6)})`,
  ].join(","),
};

export const ROLES =
  "[--illos-ground:var(--card)] [--illos-ink:var(--card-foreground)] [--illos-if-raised:var(--card)] [--illos-if-surface:color-mix(in_oklab,var(--foreground)_4%,var(--card))] [--illos-if-line:color-mix(in_oklab,var(--foreground)_16%,var(--card))] [--illos-if-muted:color-mix(in_oklab,var(--muted-foreground)_80%,var(--card))] [--illos-if-bar:color-mix(in_oklab,var(--foreground)_9%,var(--card))] [--illos-if-cursor:var(--card)] [--illos-if-cursor-edge:var(--foreground)]";
