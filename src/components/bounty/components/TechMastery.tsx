"use client";

import { motion } from "framer-motion";
import { SKILLS } from "../data/bounty";

export default function TechMastery() {
  return (
    <div className="relative bg-ca-chrome/40 p-4">
      <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 -rotate-2 border border-ca-ink/10 bg-ca-chrome/80" />
      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-ca-gray mb-3">Tech Mastery Index</div>
      <div className="flex flex-col gap-3">
        {SKILLS.map(({ label, pct }) => (
          <div key={label}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-[10px] text-ca-ink">{label}</span>
              <span className="font-mono text-[10px] text-ca-gray">{pct}%</span>
            </div>
            <div className="h-1.5 bg-ca-chrome w-full">
              <motion.div
                className="h-full bg-ca-blue"
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true, amount: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
