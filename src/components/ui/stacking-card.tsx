"use client";

import { Children, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

type StackingCardItemProps = {
  index: number;
  count: number;
  progress: MotionValue<number>;
  children: ReactNode;
};

function StackingCardItem({ index, count, progress, children }: StackingCardItemProps) {
  const scale = useTransform(progress, [index / count, 1], [1, 1 - (count - index) * 0.05]);

  return (
    <div
      className="stacking-card__slot sticky top-[72px] flex h-[calc(100svh-72px)] items-center justify-center max-md:!static max-md:!h-auto max-md:py-6"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        className="project-folder-card relative w-full origin-top max-md:!top-0 max-md:!transform-none"
        style={{ scale, top: `calc(-5vh + ${index * 25}px)` }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function StackingCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  const cards = Children.toArray(children);

  return (
    <section
      ref={container}
      aria-label="Featured project stack"
      className={cn("relative w-full", className)}
    >
      {cards.map((child, index) => (
        <StackingCardItem
          key={index}
          index={index}
          count={cards.length}
          progress={scrollYProgress}
        >
          {child}
        </StackingCardItem>
      ))}
    </section>
  );
}
