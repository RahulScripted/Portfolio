"use client";
import { motion } from "framer-motion";
import { rise } from "../lib/motion";
const ICON = "mx-1 inline-block h-[0.95em] w-[0.95em] -translate-y-[0.06em] align-middle";
export default function Tagline() {
  return (
    <motion.h1
      className="mt-16 max-w-5xl text-[clamp(2.5rem,8vw,5rem)] font-bold leading-[1.1] tracking-tight lg:mt-20"
      {...rise(0.5)}
    >
      I build{" "}
      <svg viewBox="0 0 48 48" className={ICON} aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#16b06a" stroke="#191510" strokeWidth="3" />
        <circle cx="24" cy="24" r="12" fill="#fff" stroke="#191510" strokeWidth="3" />
        <circle cx="24" cy="24" r="5" fill="#16b06a" />
        <g className="ca-spin-slow">
          <circle cx="12" cy="14" r="2.4" fill="#191510" />
        </g>
      </svg>{" "}
      interfaces that work beautifully.{" "}
      <svg viewBox="0 0 48 48" className={ICON} aria-hidden="true">
        <g className="ca-spin-slow">
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} cx="24" cy="11" rx={r === 0 ? 6.8 : 7.5} ry="10" fill="#ff4d8d" transform={`rotate(${r} 24 24)`} />
          ))}
        </g>
        <circle cx="24" cy="24" r="5" fill="#191510" />
      </svg>
    </motion.h1>
  );
}
