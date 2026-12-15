import { motion } from "framer-motion";


export const SOFT = [0.22, 1, 0.36, 1];

export const settle = (delay = 0) => ({
  initial: { opacity: 0, y: 18, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.9, delay, ease: SOFT },
});

export const settleLarge = (delay = 0) => ({
  initial: { opacity: 0, y: 24, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "0px 0px -12% 0px" },
  transition: { duration: 1, delay, ease: SOFT },
});

export const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: SOFT },
});

export const spring = { type: "spring", stiffness: 400, damping: 15 };


const iconProps = (size) => ({
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
});


export function ChevronUpIcon({ size = 18, rotate = 0 }) {
  return (
    <motion.svg
      {...iconProps(size)}
      variants={{ rest: { y: 0, rotate }, hover: { y: -3, rotate } }}
      transition={spring}
    >
      <polyline points="18 15 12 9 6 15" />
    </motion.svg>
  );
}

export function DownloadIcon({ size = 18 }) {
  return (
    <motion.svg
      {...iconProps(size)}
      variants={{ rest: { y: 0 }, hover: { y: 3 } }}
      transition={spring}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </motion.svg>
  );
}




export function ArrowLeftIcon({ size = 18 }) {
  return (
    <svg {...iconProps(size)}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

export function ArrowUpIcon({ size = 18, rotate = 0 }) {
  return (
    <svg {...iconProps(size)} style={{ transform: `rotate(${rotate}deg)` }}>
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  );
}

export function ExternalLinkIcon({ size = 18 }) {
  return (
    <svg {...iconProps(size)} className="inline-block ml-0.5">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
