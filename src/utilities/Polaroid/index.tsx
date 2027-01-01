"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/utilities/Skeleton";
import Tape from "@/utilities/Tape";

type Props = {
  src: StaticImageData;
  alt: string;
  rotate?: number;
  className?: string;
  tapes?: [string, string];
  caption?: string;
  wide?: boolean;
  sizes?: string;
  priority?: boolean;
};

export default function Polaroid({
  src,
  alt,
  rotate = 0,
  className,
  tapes = ["var(--ca-cyan)", "var(--ca-yellow-soft)"],
  caption,
  wide,
  sizes = "270px",
  priority,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  return (
    // overflow-visible so the tapes can poke above the top edge without clipping.
    <figure
      className={cn("relative overflow-visible", className)}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* Left tape: inline style positions it on the top-left corner */}
      <Tape
        color={tapes[0]}
        className="absolute z-10 -rotate-[38deg]"
        style={{ left: "-16px", top: "-12px" }}
      />
      {/* Right tape: inline style positions it on the top-right corner */}
      <Tape
        color={tapes[1]}
        className="absolute z-10 rotate-[38deg]"
        style={{ right: "-16px", top: "-12px" }}
      />
      <div
        className={cn(
          "w-full border border-ca-ink/15 bg-[#f4f4f2] p-[6%] shadow-[0_10px_22px_rgba(25,21,16,0.22)]",
          caption && "pb-2",
        )}
      >
        <div
          className={cn(
            "relative w-full overflow-hidden",
            wide ? "aspect-[16/10]" : "aspect-[4/5]",
          )}
        >
          {!loaded && <Skeleton className="absolute inset-0 h-full w-full rounded-none" />}
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            quality={90}
            placeholder="blur"
            priority={priority}
            onLoad={() => setLoaded(true)}
            className={cn(
              "transition-opacity duration-500",
              wide ? "object-contain object-center" : "object-cover object-top",
              loaded ? "opacity-100" : "opacity-0",
            )}
            draggable={false}
          />
        </div>
        {caption && (
          <figcaption className="ca-hand pt-2 text-center text-2xl leading-none text-ca-ink">
            {caption}
          </figcaption>
        )}
      </div>
    </figure>
  );
}
