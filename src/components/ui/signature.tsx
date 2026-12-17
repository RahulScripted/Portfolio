"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { SIGNATURE_PATHS, SIGNATURE_VIEWBOX } from "./signature-paths";

/**
 * Handwritten signature that draws itself in, letter by letter.
 * Adapted from Spell UI's Signature (https://spell.sh/docs/signature, MIT): the glyph outlines are
 * pre-baked (see signature-paths.ts) instead of fetching and parsing a font in the browser.
 */

const PATH_DELAY_STEP = 0.2;
const OPACITY_DELAY_OFFSET = 0.01;
const MASK_STROKE = 12;

const PATH_VARIANTS = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

const transition = (index: number, duration: number, delay: number) => {
  const pathDelay = delay + index * PATH_DELAY_STEP;
  return {
    pathLength: { delay: pathDelay, duration, ease: "easeInOut" as const },
    opacity: { delay: pathDelay + OPACITY_DELAY_OFFSET, duration: 0.01 },
  };
};

interface SignatureProps {
  color?: string;
  duration?: number;
  delay?: number;
  className?: string;
  label?: string;
}

export function Signature({ color = "currentColor", duration = 1.5, delay = 0, className, label = "Rahul Goswami" }: SignatureProps) {
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;
  const [, , w, h] = SIGNATURE_VIEWBOX.split(" ").map(Number);

  return (
    <motion.svg
      viewBox={SIGNATURE_VIEWBOX}
      width={w}
      height={h}
      fill="none"
      role="img"
      aria-label={label}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {SIGNATURE_PATHS.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="white"
              strokeWidth={MASK_STROKE}
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={PATH_VARIANTS}
              transition={transition(i, duration, delay)}
            />
          ))}
        </mask>
      </defs>
      {SIGNATURE_PATHS.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={color}
          strokeWidth={1.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          variants={PATH_VARIANTS}
          transition={transition(i, duration, delay)}
        />
      ))}
      <g mask={`url(#${maskId})`}>
        {SIGNATURE_PATHS.map((d, i) => (
          <path key={i} d={d} fill={color} />
        ))}
      </g>
    </motion.svg>
  );
}

export default Signature;
