"use client";
import { useState, type PointerEvent } from "react";
import { motion, useSpring } from "framer-motion";
import { CITY, NAME, ROLE } from "@/lib/site";
import Underline from "@/utilities/Underline";
import { T0, drop, rise } from "../../lib/motion";
import DragLens from "./components/DragLens";
import SideNotes from "./components/SideNotes";
const MOBILE_NOTE = "ca-hand inline-block px-4 py-2 text-xl leading-snug shadow-[2px_3px_8px_rgba(17,18,18,0.18)]";
export default function NamePlate() {
  const [isReady, setIsReady] = useState(false);
  const [lensVisible, setLensVisible] = useState(false);
  const lensX = useSpring(0, { stiffness: 220, damping: 20, mass: 0.7 });
  const lensY = useSpring(0, { stiffness: 220, damping: 20, mass: 0.7 });

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (!isReady || event.pointerType !== "mouse") return;
    setLensVisible(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isReady || event.pointerType !== "mouse") return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const maxX = width / 2;
    const maxY = height / 2;
    lensX.set(Math.max(-maxX, Math.min(maxX, event.clientX - left - width / 2)));
    lensY.set(Math.max(-maxY, Math.min(maxY, event.clientY - top - height / 2)));
    if (!lensVisible) setLensVisible(true);
  }

  function handlePointerLeave() {
    setLensVisible(false);
    lensX.set(0);
    lensY.set(0);
  }

  return (
    <div className="relative flex w-full flex-col items-center">
      <motion.div className="flex flex-col items-center" {...rise(0, 10, 0.7)}>
        <p className="ca-hand text-3xl">my name is</p>
        <Underline />
      </motion.div>
      <div
        className="relative mt-5"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.55 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 16, delay: T0 + 0.15 }}
          onAnimationComplete={() => setIsReady(true)}
        >
          <div className="ca-doodle-box relative inline-block border-[3px] border-ca-orange px-5 py-1 sm:px-10 sm:py-2">
            <h2 className="ca-display inline-block whitespace-nowrap text-[clamp(56px,13vw,170px)] leading-[0.95] tracking-tight">{NAME}</h2>
          </div>
        </motion.div>
        <SideNotes />
        <DragLens x={lensX} y={lensY} visible={isReady && lensVisible} />
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:hidden">
        <motion.span {...drop(0.7, -5)} className={`${MOBILE_NOTE} bg-ca-yellow !text-[#0e0e11]`}>{ROLE}</motion.span>
        <motion.span {...drop(0.85, 4)} className={`${MOBILE_NOTE} bg-ca-mint`}>{CITY}</motion.span>
      </div>
    </div>
  );
}
