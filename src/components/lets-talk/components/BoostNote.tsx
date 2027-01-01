"use client";
import { useState } from "react";
import { IconBolt } from "@/utilities/Icons";
import Image from "next/image";
import { PHOTOS } from "@/lib/photos";
import Sticky from "@/utilities/Sticky";
export default function BoostNote() {
  const [boosts, setBoosts] = useState(1);
  return (
    <Sticky color="var(--ca-cyan)" rotate={-3} className="absolute -left-4 -top-14 z-10 hidden w-[320px] items-center gap-3 px-5 py-4 text-left sm:flex md:-left-24" tape>
      <Image src={PHOTOS.portrait.src} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
      <button
        type="button"
        onClick={() => setBoosts((b) => b + 1)}
        aria-label={`Boost, ${boosts} so far`}
        className="ca-mono inline-flex items-center gap-1 rounded-md border border-ca-blue bg-ca-surface/60 px-2 py-0.5 text-xs font-bold text-ca-ink transition-transform active:scale-90"
      >
        <IconBolt className="h-3 w-3" /> {boosts}
      </button>
    </Sticky>
  );
}
