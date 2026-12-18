"use client";
import { motion } from "framer-motion";
import { TILES, WAVY } from "../data/tiles";
export default function EmojiTiles() {
  return (
    <div className="mt-10 flex justify-center gap-1.5" aria-hidden="true">
      {TILES.map(({ bg, emoji }, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 24, scale: 0.7 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.07 }}
          className="flex h-[70px] w-[63px] items-center justify-center text-3xl"
          style={{ background: bg, clipPath: WAVY }}
        >
          {emoji}
        </motion.span>
      ))}
    </div>
  );
}
