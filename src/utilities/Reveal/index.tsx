"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { SOFT } from "@/lib/motion";
type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
};
export default function Reveal({ children, delay = 0, y = 26, className, once = true }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease: SOFT }}
    >
      {children}
    </motion.div>
  );
}
