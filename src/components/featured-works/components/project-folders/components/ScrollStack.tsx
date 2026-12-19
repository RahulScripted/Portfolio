"use client";
import { Children, Fragment, isValidElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Offset = number | string;

type ScrollStackProps = {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemStackDistance?: number;
  stackPosition?: Offset;
  itemScale?: number;
  baseScale?: number;
  dimAmount?: number;
  blurAmount?: number;
  holdDistance?: number;
};

type ScrollStackItemProps = {
  children: ReactNode;
  itemClassName?: string;
  style?: CSSProperties;
};

const resolveOffset = (value: Offset, size: number) => {
  if (typeof value === "number") return value;
  const text = value.trim();
  if (text.endsWith("%")) return (parseFloat(text) / 100) * size;
  return parseFloat(text) || 0;
};

const toLength = (value: Offset) => (typeof value === "number" ? `${value}px` : value);

export function ScrollStackItem({ children, itemClassName = "", style }: ScrollStackItemProps) {
  return (
    <div className={`scroll-stack-card ${itemClassName}`.trim()} style={style}>
      {children}
      <span className="scroll-stack-card__shade" aria-hidden="true" />
    </div>
  );
}

export default function ScrollStack({
  children,
  className = "",
  itemDistance = 130,
  itemStackDistance = 24,
  stackPosition = "15%",
  itemScale = 0.05,
  baseScale = 0.85,
  dimAmount = 0.08,
  blurAmount = 0,
  holdDistance = 200,
}: ScrollStackProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);

  useEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    const end = endRef.current;
    if (!root || !inner || !end) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const slots = Array.from(inner.children).filter(
        (child): child is HTMLElement => child instanceof HTMLElement && child.hasAttribute("data-stack-slot"),
      );
      if (!slots.length) return;

      const viewHeight = window.innerHeight;
      const stackTop = resolveOffset(stackPosition, viewHeight);
      const heights = slots.map((slot) => slot.offsetHeight);
      const tops = slots.map((slot) => slot.getBoundingClientRect().top);
      const lastPin = stackTop + (slots.length - 1) * itemStackDistance;
      const lastHeight = heights[heights.length - 1] ?? 0;
      const endHeight = holdDistance + Math.max(0, viewHeight - lastPin - lastHeight);
      if (end.style.height !== `${endHeight}px`) end.style.height = `${endHeight}px`;

      const depths = slots.map(() => 0);
      for (let next = 1; next < slots.length; next++) {
        const pinBefore = stackTop + (next - 1) * itemStackDistance;
        const start = pinBefore + heights[next - 1];
        const span = Math.max(1, start - pinBefore - itemStackDistance);
        const cover = Math.min(1, Math.max(0, (start - tops[next]) / span));
        for (let previous = 0; previous < next; previous++) depths[previous] += cover;
      }

      const dimStep = Math.min(Math.max(dimAmount, 0), 1);
      slots.forEach((slot, index) => {
        const card = slot.firstElementChild;
        if (!(card instanceof HTMLElement)) return;

        const depth = depths[index];
        const scale = Math.max(Math.min(baseScale, 1), 1 - depth * itemScale);
        const blur = depth * blurAmount;
        const dim = 1 - Math.pow(1 - dimStep, depth);
        card.style.transform = reduceMotion && depth > 0 ? "" : depth < 0.0005 ? "" : `scale(${scale.toFixed(4)})`;
        card.style.filter = reduceMotion || blur <= 0.01 ? "" : `blur(${blur.toFixed(2)}px)`;
        card.style.setProperty("--scroll-stack-dim", reduceMotion ? "0" : dim.toFixed(3));
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(root);
    observer?.observe(inner);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [baseScale, blurAmount, dimAmount, holdDistance, itemScale, itemStackDistance, stackPosition]);

  return (
    <div ref={rootRef} className={`scroll-stack scroll-stack--window ${className}`.trim()}>
      <div ref={innerRef} className="scroll-stack__inner">
        {items.map((child, index) => {
          const gap = itemDistance - (items.length - index) * itemStackDistance;
          return (
            <Fragment key={isValidElement(child) ? (child.key ?? index) : index}>
              {index > 0 && (
                <div aria-hidden="true" style={{ height: Math.max(0, gap), marginTop: Math.min(0, gap) }} />
              )}
              <div
                data-stack-slot=""
                className="scroll-stack__slot"
                style={{
                  top: `calc(${toLength(stackPosition)} + ${index * itemStackDistance}px)`,
                  marginBottom: (items.length - 1 - index) * itemStackDistance,
                  zIndex: index + 1,
                }}
              >
                {child}
              </div>
            </Fragment>
          );
        })}
        <div ref={endRef} className="scroll-stack__end" aria-hidden="true" />
      </div>
    </div>
  );
}
