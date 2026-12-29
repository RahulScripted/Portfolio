"use client";
import type { MotionValue } from "framer-motion";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const CORNERS = ["-left-2 -top-2", "-right-2 -top-2", "-bottom-2 -left-2", "-bottom-2 -right-2"];

export default function DragLens({
  x,
  y,
  visible,
  className,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  visible: boolean;
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.35 }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.35 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ x, y }}
      className={cn(
        "drag-lens pointer-events-none absolute left-[calc(50%-9rem)] top-[calc(50%-9rem)] z-30 hidden h-72 w-72 [backdrop-filter:invert(1)] lg:block",
        className,
      )}
    >
      {CORNERS.map((corner) => (
        <span key={corner} className={`absolute h-4 w-4 bg-ca-ink ${corner}`} />
      ))}
    </motion.span>
  );
}
