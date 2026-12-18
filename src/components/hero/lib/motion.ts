import { SOFT } from "@/lib/motion";
// Hero animations start once the CSS preloader has faded out (~1.9s).
export const T0 = 1.9;
export const drop = (delay: number, rotate: number) => ({
  initial: { opacity: 0, y: -90, rotate: rotate * 2 },
  animate: { opacity: 1, y: 0, rotate },
  transition: { type: "spring" as const, stiffness: 140, damping: 14, delay: T0 + delay },
});
export const rise = (delay: number, y = 24, duration = 0.9) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration, delay: T0 + delay, ease: SOFT },
});
