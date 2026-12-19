"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { CITY, NAME, ROLE } from "@/lib/site";
import Underline from "@/utilities/Underline";
import { T0, drop, rise } from "../../lib/motion";
import DragLens from "./components/DragLens";
import SideNotes from "./components/SideNotes";
const MOBILE_NOTE = "ca-hand inline-block px-4 py-2 text-xl leading-snug shadow-[2px_3px_8px_rgba(17,18,18,0.18)]";
export default function NamePlate() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="relative flex w-full flex-col items-center">
      <motion.div className="flex flex-col items-center" {...rise(0, 10, 0.7)}>
        <p className="ca-hand text-3xl">my name is</p>
        <Underline />
      </motion.div>
      <div ref={box} className="relative mt-5">
        <motion.div initial={{ opacity: 0, scale: 0.55 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 160, damping: 16, delay: T0 + 0.15 }}>
          <div className="ca-doodle-box relative inline-block border-[3px] border-ca-orange px-5 py-1 sm:px-10 sm:py-2">
            <h2 className="ca-display inline-block whitespace-nowrap text-[clamp(56px,13vw,170px)] leading-[0.95] tracking-tight">{NAME}</h2>
          </div>
        </motion.div>
        <SideNotes />
        <DragLens bounds={box} />
      </div>
      <motion.p
        {...rise(0.6, 8, 0.6)}
        className="ca-mono mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ca-ink/70 sm:text-xs"
      >
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ca-blue" />
        Open to new opportunities
      </motion.p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:hidden">
        <motion.span {...drop(0.7, -5)} className={`${MOBILE_NOTE} bg-ca-yellow`}>{ROLE}</motion.span>
        <motion.span {...drop(0.85, 4)} className={`${MOBILE_NOTE} bg-ca-mint`}>{CITY}</motion.span>
      </div>
    </div>
  );
}
