"use client";
import { motion } from "framer-motion";
import { rise } from "../lib/motion";

const ICON = "mx-1 inline-block h-[0.95em] w-[0.95em] -translate-y-[0.06em] align-middle";

// Target/bullseye: outer ring spins slowly to show it's alive.
function SpinTarget() {
  return (
    <svg viewBox="0 0 48 48" className={ICON} aria-hidden="true">
      {/* Outer spinning ring */}
      <circle
        cx="24" cy="24" r="22"
        fill="none"
        stroke="#191510"
        strokeWidth="3"
        strokeDasharray="8 4"
        className="ca-spin-slow"
        style={{ transformOrigin: "24px 24px" }}
      />
      <circle cx="24" cy="24" r="22" fill="#16b06a" stroke="#191510" strokeWidth="3" />
      <circle cx="24" cy="24" r="12" fill="#fff" stroke="#191510" strokeWidth="3" />
      {/* Inner dot spins opposite direction */}
      <circle cx="24" cy="24" r="5" fill="#16b06a" />
      <circle cx="12" cy="14" r="2.4" fill="#191510" className="ca-spin-slow" style={{ transformOrigin: "24px 24px", animationDirection: "reverse" }} />
    </svg>
  );
}

// Flower SVG (replaces emoji) — rotates continuously.
function SpinFlower() {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`${ICON} ca-spin-slow`}
      style={{ transformOrigin: "24px 24px" }}
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <ellipse
          key={r}
          cx="24" cy="11"
          rx="7.5" ry="10"
          fill="#ff4d8d"
          transform={`rotate(${r} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="5" fill="#191510" />
    </svg>
  );
}

export default function Tagline() {
  return (
    <motion.h2
      className="mt-16 max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:mt-20 lg:text-6xl"
      {...rise(0.5)}
    >
      I build <SpinTarget /> interfaces that work beautifully. <SpinFlower />
    </motion.h2>
  );
}
