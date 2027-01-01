"use client";
import { motion } from "framer-motion";
import { SKILL_PILLS } from "../data/tiles";

export default function IconTiles() {
  return (
    <ul className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-3" aria-label="Skills and roles">
      {SKILL_PILLS.map(({ label, bg, rotate }, i) => (
        <motion.li
          key={label}
          initial={{ opacity: 0, y: 16, scale: 0.9, rotate: rotate * 2 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotate }}
          whileHover={{ y: -3, rotate: 0, scale: 1.04 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.06 }}
          className="ca-mono inline-flex select-none items-center rounded-full border-2 border-ca-ink px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-ca-ink shadow-[3px_3px_0_var(--ca-ink)] transition-shadow hover:shadow-[4px_4px_0_var(--ca-ink)]"
          style={{
            backgroundColor: bg,
            color: bg === "var(--ca-yellow)" ? "#0e0e11" : undefined,
          }}
        >
          {label}
        </motion.li>
      ))}
    </ul>
  );
}
