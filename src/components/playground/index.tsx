"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SOFT } from "@/lib/motion";
import Polaroid from "@/utilities/Polaroid";
import ZoomControls from "./components/ZoomControls";
import { CARDS, clampZoom } from "./data/cards";
export default function Playground() {
  const [zoom, setZoom] = useState(1);
  return (
    <section className="ca-grid relative h-[calc(100svh-57px)] min-h-[560px] overflow-hidden" aria-label="Playground pinboard">
      <div className="pointer-events-none absolute inset-x-0 top-10 z-20 text-center">
        <p className="ca-hand text-2xl">playground</p>
        <h1 className="ca-display text-[clamp(56px,7vw,100px)] leading-[0.95]">Just for fun</h1>
      </div>
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.1}
        animate={{ scale: zoom }}
        transition={{ type: "spring", stiffness: 220, damping: 28 }}
        className="absolute left-1/2 top-1/2 -ml-[1100px] -mt-[600px] h-[1200px] w-[2200px] cursor-grab active:cursor-grabbing"
        aria-label="Draggable pinboard"
      >
        {CARDS.map((c, i) => (
          <motion.div
            key={c.alt}
            className="absolute"
            style={{ left: 1100 + c.x, top: 600 + c.y, width: c.w }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.07, ease: SOFT }}
          >
            <Polaroid src={c.src} alt={c.alt} caption={c.caption} wide={c.wide} rotate={c.r} tapes={c.t} sizes={`${c.w}px`} />
          </motion.div>
        ))}
      </motion.div>
      <ZoomControls zoom={zoom} onStep={(d) => setZoom((z) => clampZoom(z + d))} />
    </section>
  );
}
