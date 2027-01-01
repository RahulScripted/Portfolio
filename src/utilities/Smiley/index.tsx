"use client";
import type { PointerEvent } from "react";
import { motion, useSpring } from "framer-motion";

export default function Smiley({ className = "h-56 w-56" }: { className?: string }) {
  const eyeX = useSpring(0, { stiffness: 280, damping: 22 });
  const eyeY = useSpring(0, { stiffness: 280, damping: 22 });

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerType !== "mouse") return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    eyeX.set(((event.clientX - left) / width - 0.5) * 8);
    eyeY.set(((event.clientY - top) / height - 0.5) * 4);
  }

  function handlePointerLeave() {
    eyeX.set(0);
    eyeY.set(0);
  }

  return (
    <svg
      viewBox="0 0 120 120"
      className={`ca-keep-ink ${className}`}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <circle cx="60" cy="60" r="56" fill="#f7c948" stroke="#191510" strokeWidth="2.5" />
      <motion.g style={{ x: eyeX, y: eyeY }}>
        <g className="ca-blink" style={{ transformOrigin: "60px 47px" }}>
          <rect x="39" y="34" width="11" height="27" rx="5.5" fill="#191510" />
          <rect x="70" y="34" width="11" height="27" rx="5.5" fill="#191510" />
        </g>
      </motion.g>
      <circle cx="31" cy="72" r="8" fill="#f28d6b" />
      <circle cx="89" cy="72" r="8" fill="#f28d6b" />
      <path d="M34 69 Q60 96 86 69" fill="none" stroke="#191510" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
