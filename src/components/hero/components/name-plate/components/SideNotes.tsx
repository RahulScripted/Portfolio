"use client";
import { motion } from "framer-motion";
import { CITY, ROLE } from "@/lib/site";
import Arrow from "@/utilities/Arrow";
import { drop } from "../../../lib/motion";
const PILL = "pointer-events-auto absolute top-0 inline-block h-7 w-16 -translate-y-1/2 rounded-full border-[3px] border-white shadow-[0_4px_10px_rgba(25,21,16,0.25)]";
const NOTE = "ca-hand inline-block px-4 py-2 text-2xl leading-snug shadow-[2px_3px_8px_rgba(17,18,18,0.18)]";
// Desktop-only decorations pinned to the corners of the name box, kept inside the viewport.
export default function SideNotes() {
  return (
    <div className="pointer-events-none absolute inset-x-0 -inset-y-6 hidden lg:block" aria-hidden="true">
      <motion.span {...drop(0.35, -14)} className={`${PILL} left-0 -translate-x-1/2 bg-ca-mint`} />
      <motion.span {...drop(0.45, 12)} className={`${PILL} right-0 translate-x-1/2 bg-ca-yellow-soft`} />
      <div className="pointer-events-auto absolute bottom-0 left-0 -translate-x-[35%] translate-y-1/2">
        <motion.span {...drop(0.7, -7)} className="relative inline-block">
          <span className={`${NOTE} bg-ca-yellow !text-[#0e0e11]`}>{ROLE}</span>
          <Arrow className="absolute -right-7 -top-4 h-8 w-8 -scale-x-100" />
        </motion.span>
      </div>
      <div className="pointer-events-auto absolute bottom-0 right-0 translate-x-[35%] translate-y-1/2">
        <motion.span {...drop(0.85, 4)} className="relative inline-block">
          <Arrow className="absolute -left-6 -top-6 h-8 w-8" />
          <span className={`${NOTE} bg-ca-mint`}>{CITY}</span>
        </motion.span>
      </div>
    </div>
  );
}
