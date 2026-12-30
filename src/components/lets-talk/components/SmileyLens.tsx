"use client";
import { useState, type PointerEvent } from "react";
import { useSpring } from "framer-motion";
import DragLens from "@/components/hero/components/name-plate/components/DragLens";
import Smiley from "@/utilities/Smiley";

export default function SmileyLens() {
  const [lensVisible, setLensVisible] = useState(false);
  const lensX = useSpring(0, { stiffness: 220, damping: 20, mass: 0.7 });
  const lensY = useSpring(0, { stiffness: 220, damping: 20, mass: 0.7 });

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") setLensVisible(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const maxX = width / 2;
    const maxY = height / 2;
    lensX.set(Math.max(-maxX, Math.min(maxX, event.clientX - left - width / 2)));
    lensY.set(Math.max(-maxY, Math.min(maxY, event.clientY - top - height / 2)));
  }

  function handlePointerLeave() {
    setLensVisible(false);
    lensX.set(0);
    lensY.set(0);
  }

  return (
    <div
      className="relative inline-block"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <Smiley className="h-48 w-48 drop-shadow-[0_8px_24px_rgba(255,77,141,0.3)]" />
      <DragLens
        x={lensX}
        y={lensY}
        visible={lensVisible}
        className="left-[calc(50%-4.5rem)] top-[calc(50%-4.5rem)] h-36 w-36"
      />
    </div>
  );
}
