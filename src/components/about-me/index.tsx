import Link from "next/link";
import { IconArrowUR } from "@/utilities/Icons";
import { PHOTOS } from "@/lib/photos";
import Polaroid from "@/utilities/Polaroid";
import Reveal from "@/utilities/Reveal";
import EmojiTiles from "./components/EmojiTiles";
import { BIO } from "./data/tiles";
export default function AboutMe() {
  return (
    <section className="relative overflow-hidden bg-transparent px-4 pb-28 pt-20 sm:pt-28">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute left-0 top-0 h-12 w-full text-ca-gray/60" aria-hidden="true">
        <path d="M0 58 C 240 40, 420 8, 720 4 S 1200 30, 1440 14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <p className="ca-hand absolute left-[9%] top-14 text-2xl">about me!</p>
      <div className="relative mx-auto max-w-3xl text-center lg:max-w-[52%] xl:max-w-3xl">
        <Reveal>
          <span className="ca-doodle-box inline-block border-2 border-ca-ink px-6 py-2 font-sans text-3xl font-medium">what&apos;s up</span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="ca-hand mt-8 text-[clamp(30px,3.6vw,52px)] leading-[1.22]">{BIO}</p>
        </Reveal>
        <EmojiTiles />
        <Reveal delay={0.1}>
          <Link href="/about" className="ca-mono mt-10 inline-flex items-center gap-2 border-b-2 border-ca-ink pb-1 text-xs font-bold uppercase tracking-[0.2em]">
            More about me <IconArrowUR className="h-3 w-3" />
          </Link>
        </Reveal>
      </div>
      <Polaroid {...PHOTOS.outdoors} rotate={-8} className="pointer-events-none absolute left-[3%] top-[34%] hidden w-[19%] max-w-[270px] lg:block" />
      <Polaroid {...PHOTOS.portrait} rotate={7} className="pointer-events-none absolute right-[3%] top-[16%] hidden w-[19%] max-w-[270px] lg:block" />
    </section>
  );
}
