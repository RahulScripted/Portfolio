"use client";
import type { RefObject } from "react";
import { motion } from "framer-motion";
import { T0 } from "../../../lib/motion";
const CORNERS = ["-left-2 -top-2", "-right-2 -top-2", "-bottom-2 -left-2", "-bottom-2 -right-2"];
// A square that inverts whatever is under it; always visible, drag it across the name.
export default function DragLens({ bounds }: { bounds: RefObject<HTMLDivElement | null> }) {
  return (
    <motion.span
      aria-hidden="true"
      drag="x"
      dragConstraints={bounds}
      dragElastic={0.08}
      dragMomentum={false}
      // Start centred on the name, then animate to left-third position so it's clearly visible from load.
      initial={{ opacity: 0, scale: 0.35, x: 0 }}
      animate={{ opacity: 1, scale: 1, x: "-30%" }}
      whileDrag={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: T0 + 0.6 }}
      className="absolute left-[calc(50%-9rem)] top-[calc(50%-9rem)] z-30 hidden h-72 w-72 cursor-grab touch-none [backdrop-filter:invert(1)] active:cursor-grabbing lg:block"
    >
      {CORNERS.map((p) => (
        <span key={p} className={`absolute h-4 w-4 bg-ca-ink ${p}`} />
      ))}
    </motion.span>
  );
}
