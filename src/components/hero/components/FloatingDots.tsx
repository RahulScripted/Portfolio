"use client";
import { motion } from "framer-motion";
import { drop } from "../lib/motion";
export default function FloatingDots() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <motion.span {...drop(0.5, -6)} className="absolute left-[12%] top-[52%] h-20 w-20 rounded-full bg-ca-orange" />
      <motion.span {...drop(0.65, 6)} className="absolute right-[12%] top-[56%] h-20 w-20 rounded-full bg-ca-orange" />
    </div>
  );
}
