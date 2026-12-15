import { motion } from "framer-motion";
import { SOFT } from "@animations";

const view = { once: true, margin: "0px 0px -12% 0px" };
const lift = (delay) => ({
  exit: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease: SOFT } },
});

export default function SectionHeader({ eyebrow, title, aside }) {
  return (
    <motion.div className="mb-[30px]" initial="exit" whileInView="shown" viewport={view}>
      <div className="flex flex-wrap items-center justify-between gap-5 pb-2.5">
        <div>
          <motion.span className="section-eyebrow inline-block" variants={lift(0)}>
            {eyebrow}
          </motion.span>
          <h2 className="mt-1.5 section-h2">
            <span className="mask-line">
              <motion.span
                className="block"
                variants={{ exit: { y: "108%" }, shown: { y: "0%", transition: { duration: 1, delay: 0.08, ease: SOFT } } }}
              >
                {title}
              </motion.span>
            </span>
          </h2>
        </div>
        {aside && (
          <motion.span
            className="font-gothic text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft whitespace-nowrap hidden sm:block"
            variants={lift(0.2)}
          >
            {aside}
          </motion.span>
        )}
      </div>
      <motion.div
        className="section-rule origin-left"
        variants={{ exit: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 1.2, delay: 0.15, ease: SOFT } } }}
      />
    </motion.div>
  );
}
