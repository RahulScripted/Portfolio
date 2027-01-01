import Link from "next/link";
import { IconArrowUR } from "@/utilities/Icons";
import secondPhoto from "@/asset/webps/Miscellaneous/second.webp";
import { PHOTOS } from "@/lib/photos";
import Polaroid from "@/utilities/Polaroid";
import Reveal from "@/utilities/Reveal";
import EmojiTiles from "./components/EmojiTiles";
import { BIO } from "./data/tiles";
export default function AboutMe() {
  return (
    <section className="relative overflow-hidden bg-transparent px-5 pb-20 pt-16 sm:px-4 sm:pb-28 sm:pt-28">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute left-0 top-0 h-10 w-full text-ca-gray/60 sm:h-12" aria-hidden="true">
        <path d="M0 58 C 240 40, 420 8, 720 4 S 1200 30, 1440 14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <p className="ca-hand mb-3 text-center text-xl sm:text-2xl lg:mb-0 lg:text-left lg:absolute lg:left-[9%] lg:top-14">about me!</p>
      <div className="relative z-10 mx-auto max-w-3xl text-center lg:max-w-[52%] xl:max-w-3xl">
        <Reveal>
          <span className="ca-doodle-box inline-block border-2 border-ca-ink px-5 py-1.5 font-sans text-2xl font-medium sm:px-6 sm:py-2 sm:text-3xl">what&apos;s up</span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="ca-hand mt-6 text-[clamp(24px,6vw,52px)] leading-[1.28] sm:mt-8 sm:leading-[1.22]">{BIO}</p>
        </Reveal>
        <EmojiTiles />
        <Reveal delay={0.1}>
          <Link href="/about" className="ca-mono mt-10 inline-flex items-center gap-2 border-b-2 border-ca-ink pb-1 text-xs font-bold uppercase tracking-[0.2em]">
            More about me <IconArrowUR className="h-3 w-3" />
          </Link>
        </Reveal>
      </div>
      <Polaroid {...PHOTOS.outdoors} rotate={-8} className="pointer-events-none absolute left-[3%] top-[34%] z-0 hidden w-[19%] max-w-[270px] lg:block" />
      <Polaroid src={secondPhoto} alt={PHOTOS.portrait.alt} rotate={7} className="pointer-events-none absolute right-[3%] top-[16%] z-0 hidden w-[19%] max-w-[270px] lg:block" />
    </section>
  );
}
