"use client";
import { motion } from "framer-motion";
import { TILES, WAVY } from "../data/tiles";

export default function IconTiles() {
  return (
    <div className="mt-10 flex justify-center gap-1.5" aria-hidden="true">
      {TILES.map(({ bg, icon, label }, i) => (
        <motion.span
          key={label}
          initial={{ opacity: 0, y: 24, scale: 0.7 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.07 }}
          className="flex h-[70px] w-[63px] items-center justify-center"
          style={{ background: bg, clipPath: WAVY, color: "rgba(25,21,16,0.75)" }}
        >
          <svg
            viewBox="0 0 48 48"
            className="h-8 w-8"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: icon }}
          />
        </motion.span>
      ))}
    </div>
  );
}
