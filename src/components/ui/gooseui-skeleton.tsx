import type * as React from "react";
import { cn } from "@/lib/utils";

type SkeletonVariant = "pulse" | "shimmer" | "wave";
type SkeletonShape = "rect" | "text" | "circle";

const shapes: Record<SkeletonShape, string> = {
  rect: "rounded-md",
  text: "h-4 w-full rounded-sm",
  circle: "size-10 shrink-0 rounded-full",
};

const BLOCK = '[data-slot="skeleton"]:not([data-loading="false"])';

function resolved(variant: SkeletonVariant, tail = "") {
  return [
    `${BLOCK}[data-variant="${variant}"]${tail}`,
    `[data-slot="skeleton-group"][data-variant="${variant}"] ${BLOCK}:not([data-variant])${tail}`,
  ].join(",");
}

const css = `
@keyframes goose-skeleton-pulse { 50% { opacity: 0.5; } }
@keyframes goose-skeleton-sweep-x { from { background-position: 120% 0; } to { background-position: -20% 0; } }
@keyframes goose-skeleton-sweep-y { from { background-position: 0 120%; } to { background-position: 0 -20%; } }
[data-slot="skeleton"], [data-slot="skeleton-group"] {
  --skeleton-base: color-mix(in oklab, var(--foreground, #16140F) 15%, transparent);
  --skeleton-shine: color-mix(in oklab, var(--background, #FBFAF5) 80%, transparent);
}
${BLOCK}:not([data-variant]), ${BLOCK}[data-variant="pulse"] {
  animation: goose-skeleton-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
${resolved("shimmer")}, ${resolved("wave")} {
  animation: none;
  clip-path: border-box;
}
${resolved("shimmer", "::before")}, ${resolved("wave", "::before")} {
  content: "";
  position: var(--skeleton-layer, absolute);
  inset: 0;
  pointer-events: none;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}
${resolved("shimmer", "::before")} {
  background: linear-gradient(100deg, transparent 40%, var(--skeleton-shine) 50%, transparent 60%) no-repeat 120% 0 / 200% 100%;
  animation-name: goose-skeleton-sweep-x;
  animation-duration: 1.8s;
}
${resolved("wave", "::before")} {
  background: linear-gradient(180deg, transparent 40%, var(--skeleton-shine) 50%, transparent 60%) no-repeat 0 120% / 100% 200%;
  animation-name: goose-skeleton-sweep-y;
  animation-duration: 2.4s;
}
[data-slot="skeleton-group"] {
  position: relative;
  transform: translate(0);
  --skeleton-layer: fixed;
}
[data-slot="skeleton"][data-loading] { transition: background-color 300ms ease-out, color 300ms ease-out; }
[data-slot="skeleton-content"] > * { transition: opacity 300ms ease-out; }
[data-slot="skeleton"][data-loading="true"] { color: transparent; text-shadow: none; user-select: none; }
[data-slot="skeleton"][data-loading="true"] > [data-slot="skeleton-content"] { visibility: hidden; }
[data-slot="skeleton"][data-loading="true"] > [data-slot="skeleton-content"] > * { opacity: 0; }
[data-slot="skeleton-reveal"] { transition: opacity 400ms ease-out, translate 400ms ease-out; }
@starting-style { [data-slot="skeleton-reveal"] { opacity: 0; translate: 0 6px; } }
@media (prefers-reduced-motion: reduce) {
  [data-slot="skeleton"], [data-slot="skeleton"]::before { animation: none !important; }
  [data-slot="skeleton"]::before { content: none !important; }
  [data-slot="skeleton"][data-loading], [data-slot="skeleton-content"] > *, [data-slot="skeleton-reveal"] { transition: none; }
}
`;

function SkeletonStyles() {
  return (
    <style href="goose-skeleton" precedence="goose-skeleton">
      {css}
    </style>
  );
}

type SkeletonProps = React.ComponentProps<"div"> & {
  variant?: SkeletonVariant;
  shape?: SkeletonShape;
  loading?: boolean;
};

function Skeleton({ className, variant, shape = "rect", loading, children, ...props }: SkeletonProps) {
  const wraps = children !== undefined && children !== null;
  const active = !wraps || loading !== false;
  return (
    <>
      <SkeletonStyles />
      <div
        data-slot="skeleton"
        data-variant={variant}
        data-shape={shape}
        data-loading={wraps ? String(active) : undefined}
        aria-busy={wraps && active ? true : undefined}
        className={cn("relative", active && "bg-[var(--skeleton-base)]", shapes[shape], className)}
        {...props}
      >
        {wraps ? (
          <span data-slot="skeleton-content" aria-hidden={active ? true : undefined} className="contents">
            {children}
          </span>
        ) : null}
      </div>
    </>
  );
}

type SkeletonGroupProps = React.ComponentProps<"div"> & {
  variant?: SkeletonVariant;
  label?: string;
};

function SkeletonGroup({ className, variant = "shimmer", label = "Loading…", children, ...props }: SkeletonGroupProps) {
  return (
    <>
      <SkeletonStyles />
      <div data-slot="skeleton-group" data-variant={variant} role="status" aria-busy="true" className={className} {...props}>
        <span className="sr-only">{label}</span>
        {children}
      </div>
    </>
  );
}

const LINE_WIDTHS = [100, 94, 97, 88];
const LAST_LINE_WIDTH = 62;

type SkeletonTextProps = Omit<React.ComponentProps<"div">, "children"> & {
  lines?: number;
  variant?: SkeletonVariant;
  lineClassName?: string;
};

function SkeletonText({ className, lines = 3, variant, lineClassName, ...props }: SkeletonTextProps) {
  const count = Math.max(1, Math.floor(lines));
  return (
    <div data-slot="skeleton-text" className={cn("flex flex-col gap-2", className)} {...props}>
      {Array.from({ length: count }, (_, index) => {
        const last = index === count - 1 && count > 1;
        const width = last ? LAST_LINE_WIDTH : LINE_WIDTHS[index % LINE_WIDTHS.length];
        return <Skeleton key={index} shape="text" variant={variant} className={lineClassName} style={{ width: `${width}%` }} />;
      })}
    </div>
  );
}

function SkeletonReveal({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <>
      <SkeletonStyles />
      <div data-slot="skeleton-reveal" className={className} {...props} />
    </>
  );
}

export { Skeleton, SkeletonGroup, SkeletonReveal, SkeletonText };
export type { SkeletonGroupProps, SkeletonProps, SkeletonShape, SkeletonTextProps, SkeletonVariant };
