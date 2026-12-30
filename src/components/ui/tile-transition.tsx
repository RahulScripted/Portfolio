"use client";

import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";

export type TileTransitionHandle = {
  /**
   * Covers the screen from a point, runs swap (change the page there, await it if it's async), then uncovers
   * outward from the same point. Resolves once the screen is clear.
   */
  run: (
    swap: () => void | Promise<void>,
    options?: { x?: number; y?: number; label?: string; holdMs?: number },
  ) => Promise<void>;
};

type Props = {
  ref?: Ref<TileTransitionHandle>;
  /** Tiles across the wider side of the screen. */
  tiles?: number;
  /** The tiles' colour. */
  color?: string;
  /** Milliseconds for one tile to grow or shrink. */
  duration?: number;
  /** Optional content (e.g. a loader) shown over the covered tiles. */
  overlay?: ReactNode;
  className?: string;
};

const SCENE = "cubic-bezier(0.76, 0, 0.24, 1)";

/**
 * A page transition in tiles. From the point you clicked, rounded tiles grow out of dots in a wave until they
 * meet and cover the screen; the page changes underneath, the new page's name (and optional overlay) shows
 * for a beat, and the tiles shrink back to dots in the same wave, outward from where it started.
 */
export function TileTransition({
  ref,
  tiles = 12,
  color = "#151515",
  duration = 340,
  overlay,
  className = "",
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const [grid, setGrid] = useState({ cols: tiles, rows: 8 });
  const [open, setOpen] = useState(false);
  const [runId, setRunId] = useState(0);
  const busy = useRef(false);

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = Math.max(w, h) / tiles;
      setGrid({ cols: Math.ceil(w / size), rows: Math.ceil(h / size) });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [tiles]);

  useImperativeHandle(ref, () => ({
    run: async (swap, options = {}) => {
      if (busy.current) return;
      busy.current = true;
      const el = host.current!;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const nodes = [...el.querySelectorAll<HTMLElement>("[data-tile]")];
      const { cols, rows } = grid;
      const ox = options.x ?? window.innerWidth / 2;
      const oy = options.y ?? window.innerHeight / 2;
      const cw = window.innerWidth / cols;
      const ch = window.innerHeight / rows;
      // Each tile's delay is its distance from the click, so the wave spreads in a circle.
      const far = Math.max(
        ...[0, window.innerWidth].flatMap((x) =>
          [0, window.innerHeight].map((y) => Math.hypot(x - ox, y - oy)),
        ),
      );
      const delay = (i: number) => {
        const x = (i % cols) * cw + cw / 2;
        const y = Math.floor(i / cols) * ch + ch / 2;
        return (Math.hypot(x - ox, y - oy) / far) * duration * 0.6;
      };
      const play = (forward: boolean) =>
        Promise.all(
          nodes.map((n, i) =>
            n.animate(
              forward
                ? [
                    { transform: "scale(0)", borderRadius: "50%" },
                    { transform: "scale(1.06)", borderRadius: "0%" },
                  ]
                : [
                    { transform: "scale(1.06)", borderRadius: "0%" },
                    { transform: "scale(0)", borderRadius: "50%" },
                  ],
              {
                duration: reduced ? 1 : duration,
                delay: reduced ? 0 : delay(i),
                easing: SCENE,
                fill: "forwards",
              },
            ).finished,
          ),
        );

      // Keep visible via React state so re-renders never hide the overlay mid-transition.
      setOpen(true);
      setRunId((n) => n + 1);
      await play(true);
      await swap();

      if (label.current && !reduced) {
        const titleEl = label.current.querySelector<HTMLElement>("[data-tile-label]");
        if (titleEl) titleEl.textContent = options.label ?? "";
        await label.current.animate(
          [
            { opacity: 0, transform: "translateY(8%)" },
            { opacity: 1, transform: "none", offset: 0.08 },
            { opacity: 1, transform: "none", offset: 0.9 },
            { opacity: 0, transform: "translateY(-8%)" },
          ],
          { duration: options.holdMs ?? 1800, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        ).finished;
      }

      await play(false);
      nodes.forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
      setOpen(false);
      busy.current = false;
    },
  }));

  return (
    <div
      ref={host}
      aria-hidden="true"
      className={`fixed inset-0 z-[1000] grid ${open ? "pointer-events-auto visible" : "pointer-events-none invisible"} ${className}`}
      style={{
        gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
        gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
      }}
    >
      {Array.from({ length: grid.cols * grid.rows }, (_, i) => (
        <div
          key={i}
          data-tile
          style={{
            background: color,
            transform: "scale(0)",
            borderRadius: "50%",
            willChange: "transform, border-radius",
          }}
        />
      ))}
      <div
        ref={label}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-12 text-center text-[var(--label,#fff)] opacity-0"
      >
        {open ? <div key={runId}>{overlay}</div> : null}
        <p
          data-tile-label
          className="ca-display text-[clamp(2.2rem,6vw,5rem)] leading-none tracking-tight text-[var(--label,#fff)]"
        />
      </div>
    </div>
  );
}

export default TileTransition;
