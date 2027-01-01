"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { motion, useAnimate, stagger } from "framer-motion";

const SLATS = 6;
const SIZE = 38;
const INNER = SIZE - 4; // account for 2px border on each side
const ICON_SIZE = 18;
const CORD_REST_H = 11;
const CORD_PULL_H = 22;
const DOT_SIZE = 7;
const STORAGE_KEY = "rg_theme";

function SunIcon() {
  return (
    <svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export default function BlindPullToggle() {
  const [isDark, setIsDark] = useState(false);
  const [animating, setAnimating] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [scope, animate] = useAnimate();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
      const dark = saved ? saved === "dark" : prefersDark && false;
      document.documentElement.classList.toggle("dark", dark);
      setIsDark(dark);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleToggle = useCallback(async () => {
    if (animating) return;
    setAnimating(true);

    await animate(
      ".bpt-cord",
      { height: CORD_PULL_H },
      { duration: 0.1, ease: [0.4, 0, 1, 1] },
    );
    animate(
      ".bpt-cord",
      { height: CORD_REST_H },
      { type: "spring", stiffness: 320, damping: 18 },
    );
    await animate(
      ".bpt-slat",
      { scaleY: 0 },
      { delay: stagger(0.03), duration: 0.09, ease: "easeIn" },
    );

    const next = !document.documentElement.classList.contains("dark");
    const apply = () => {
      flushSync(() => {
        setIsDark(next);
        document.documentElement.classList.toggle("dark", next);
        try {
          window.localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
        } catch {
          // ignore storage errors
        }
      });
    };

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || reduced || !buttonRef.current) {
      apply();
    } else {
      const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const maxDistance = Math.hypot(
        Math.max(centerX, window.innerWidth - centerX),
        Math.max(centerY, window.innerHeight - centerY),
      );
      const transition = doc.startViewTransition(apply);
      await transition.ready;
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${centerX}px ${centerY}px)`,
            `circle(${maxDistance}px at ${centerX}px ${centerY}px)`,
          ],
        },
        {
          duration: 650,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    }

    await animate(
      ".bpt-slat",
      { scaleY: 1 },
      { delay: stagger(0.03), duration: 0.12, ease: "easeOut" },
    );

    setAnimating(false);
  }, [animating, animate, isDark]);

  return (
    <div ref={scope} className="relative flex select-none flex-col items-center">
      <motion.button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
        title={isDark ? "Light mode" : "Dark mode"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className="relative cursor-pointer border-2 border-ca-ink bg-transparent shadow-[2px_2px_0_var(--ca-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ca-blue focus-visible:ring-offset-2"
        style={{
          width: SIZE,
          height: SIZE,
          borderRadius: 10,
        }}
      >
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ borderRadius: 8 }}
        >
          {Array.from({ length: SLATS }).map((_, i) => {
            const topPx = Math.round((i / SLATS) * INNER);
            const nextTopPx = i === SLATS - 1 ? INNER : Math.round(((i + 1) / SLATS) * INNER);
            const heightPx = nextTopPx - topPx;

            return (
              <div
                key={i}
                className="bpt-slat"
                style={{
                  position: "absolute",
                  top: topPx,
                  left: 0,
                  width: "100%",
                  height: heightPx,
                  overflow: "hidden",
                  transformOrigin: "50% 50%",
                }}
              >
                <div
                  className="flex items-center justify-center bg-ca-surface text-ca-ink"
                  style={{
                    position: "absolute",
                    top: -topPx,
                    left: 0,
                    width: INNER,
                    height: INNER,
                  }}
                >
                  {isDark ? <SunIcon /> : <MoonIcon />}
                </div>
              </div>
            );
          })}
        </div>
      </motion.button>

      {/* Dangling pull cord hanging just below the toggle */}
      <button
        type="button"
        onClick={handleToggle}
        tabIndex={-1}
        aria-hidden="true"
        className="absolute left-1/2 top-full z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center bg-transparent p-0"
      >
        <div
          className="bpt-cord"
          style={{
            width: 2,
            height: CORD_REST_H,
            background: "var(--ca-ink)",
            opacity: 0.55,
            borderRadius: 1,
          }}
        />
        <div
          style={{
            width: DOT_SIZE,
            height: DOT_SIZE,
            borderRadius: "50%",
            background: "var(--ca-yellow)",
            border: "1.5px solid var(--ca-ink)",
          }}
        />
      </button>
    </div>
  );
}
