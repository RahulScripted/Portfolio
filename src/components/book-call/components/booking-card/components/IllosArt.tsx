"use client";

import { memo, useEffect, useRef } from "react";
import { cx, ROLES } from "../lib/styles";

export const IllosArt = memo(function IllosArt({ svg, className }: { svg: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    const io = new IntersectionObserver(
      ([e]) => host.style.setProperty("--illos-play", e.isIntersecting ? "running" : "paused"),
      { threshold: 0.25 },
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx(
        "pointer-events-none select-none [--illos-play:paused] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full",
        ROLES,
        className,
      )}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
});
