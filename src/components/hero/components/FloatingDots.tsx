"use client";
import { motion } from "framer-motion";
import { drop } from "../lib/motion";

export default function FloatingDots() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <motion.div
        {...drop(0.5, -12)}
        className="absolute left-[12%] top-[52%] h-20 w-20"
      >
        <motion.div
          className="h-full w-full"
          animate={{ y: [0, -8, 0], rotate: [-12, -6, -12] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <picture>
            <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.webp" type="image/webp" />
            <img
              src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.gif"
              alt="😎"
              width={80}
              height={80}
              className="h-20 w-20 select-none object-contain"
              draggable={false}
            />
          </picture>
        </motion.div>
      </motion.div>

      <motion.div
        {...drop(0.65, 10)}
        className="absolute right-[12%] top-[56%] h-20 w-20"
      >
        <motion.div
          className="h-full w-full"
          animate={{ y: [0, -10, 0], rotate: [10, 4, 10] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <picture>
            <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f91f_1f3fb/512.webp" type="image/webp" />
            <img
              src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f91f_1f3fb/512.gif"
              alt="🤟"
              width={80}
              height={80}
              className="h-20 w-20 select-none object-contain"
              draggable={false}
            />
          </picture>
        </motion.div>
      </motion.div>
    </div>
  );
}
