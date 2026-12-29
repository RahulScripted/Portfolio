"use client";
import { motion } from "framer-motion";
import { drop } from "../lib/motion";
export default function FloatingDots() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <motion.svg
        {...drop(0.5, -12)}
        viewBox="0 0 80 80"
        className="absolute left-[12%] top-[52%] h-20 w-20"
      >
        <path
          d="M40 4 L49.5 23.2 L70.6 19.6 L59.4 38 L70.6 56.4 L49.5 52.8 L40 72 L30.5 52.8 L9.4 56.4 L20.6 38 L9.4 19.6 L30.5 23.2 Z"
          fill="var(--ca-orange)"
          stroke="var(--ca-ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </motion.svg>
      <motion.span
        {...drop(0.65, 10)}
        className="absolute right-[12%] top-[56%] h-20 w-20 rounded-full border-[14px] border-ca-blue"
      />
    </div>
  );
}
