"use client";
import { motion } from "framer-motion";
import { rise } from "../lib/motion";

const ICON = "mx-1 inline-block h-[0.95em] w-[0.95em] -translate-y-[0.06em] align-middle";

export default function Tagline() {
  return (
    // h1 so "I build… interfaces" is the page's main heading.
    // The name ("Rahul Goswami") is an h2 inside NamePlate.
    <motion.h1
      className="mt-12 max-w-3xl text-3xl font-semibold leading-[1.18] tracking-tight sm:mt-16 sm:text-5xl sm:leading-[1.15] lg:mt-20 lg:text-6xl"
      {...rise(0.5)}
    >
      I build{" "}
      {/* Target/bullseye — the outer ring & dot spin via a <g> so the SVG element itself stays still */}
      <svg viewBox="0 0 48 48" className={ICON} aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#16b06a" stroke="#191510" strokeWidth="3" />
        <circle cx="24" cy="24" r="12" fill="#fff" stroke="#191510" strokeWidth="3" />
        <circle cx="24" cy="24" r="5" fill="#16b06a" />
        <g className="ca-spin-slow" style={{ transformOrigin: "24px 24px" }}>
          <circle cx="12" cy="14" r="2.4" fill="#191510" />
        </g>
      </svg>{" "}
      interfaces that work beautifully.{" "}
      {/* Flower — petals spin via a <g> */}
      <svg viewBox="0 0 48 48" className={ICON} aria-hidden="true">
        <g className="ca-spin-slow" style={{ transformOrigin: "24px 24px" }}>
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse
              key={r}
              cx="24" cy="11"
              rx="7.5" ry="10"
              fill="#ff4d8d"
              transform={`rotate(${r} 24 24)`}
            />
          ))}
        </g>
        <circle cx="24" cy="24" r="5" fill="#191510" />
      </svg>
    </motion.h1>
  );
}
