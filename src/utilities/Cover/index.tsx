"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/utilities/Skeleton";
type Props = { image?: StaticImageData; title: string; caption?: string; className?: string; sizes?: string };
// A project screenshot with a skeleton shimmer until loaded, or a lettered cover when there is no screenshot to show.
export default function Cover({ image, title, caption, className, sizes = "(min-width: 768px) 50vw, 100vw" }: Props) {
  const [loaded, setLoaded] = useState(false);
  if (image) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden", className)}>
        {!loaded && <Skeleton className="absolute inset-0 h-full w-full rounded-none" />}
        <Image
          src={image}
          alt={`${title} screenshot`}
          fill
          sizes={sizes}
          placeholder="blur"
          onLoad={() => setLoaded(true)}
          className={cn(
            "object-contain object-center transition-opacity duration-500",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    );
  }
  return (
    <div role="img" aria-label={`${title} cover`} className={cn("ca-grid flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-ca-ink", className)}>
      <span className="ca-display text-[clamp(32px,5vw,72px)] leading-[0.9]">{title}</span>
      {caption && <span className="ca-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ca-ink/60">{caption}</span>}
    </div>
  );
}
