import Link from "next/link";
import { IconArrowUR } from "@/utilities/Icons";
import Reveal from "@/utilities/Reveal";
import Smiley from "@/utilities/Smiley";
import Tape from "@/utilities/Tape";
import BoostNote from "./components/BoostNote";
export default function LetsTalk() {
  return (
    <section className="relative px-4 pb-32 pt-20 text-center">
      <Reveal className="flex flex-col items-center">
        <Smiley className="h-48 w-48 drop-shadow-[0_8px_24px_rgba(255,77,141,0.3)]" />
        <h2 className="ca-display -mt-2 text-[clamp(64px,12vw,170px)] leading-[0.95]">Let&apos;s talk</h2>
        <p className="ca-hand mx-auto mt-4 max-w-md text-[clamp(22px,2.4vw,30px)] leading-snug text-ca-ink/80">
          Got a role, a project, or just want to geek out over frontend? Send a message.
        </p>
      </Reveal>
      <div className="relative mx-auto mt-16 max-w-4xl overflow-visible">
        <BoostNote />
        <Reveal>
          <Link
            href="/contact"
            className="relative block border-2 border-ca-ink bg-ca-yellow px-6 pb-20 pt-14 shadow-[12px_12px_0_#191510] transition-transform duration-300 [border-radius:6px_14px_6px_26px/6px_10px_6px_14px] hover:-translate-y-1"
          >
            {/* Tape strip centred on the top-right corner of the card */}
            <Tape color="#fffd" className="absolute -right-2 top-0 z-10 w-14 -translate-y-1/2 rotate-[8deg]" />
            <p className="ca-hand text-[clamp(22px,2.6vw,34px)]">let&apos;s build something that actually ships</p>
            <p className="ca-display mt-2 text-[clamp(72px,14vw,190px)] leading-[0.95]">Contact</p>
            <span className="ca-mono mt-8 inline-flex items-center gap-2 border-b-2 border-ca-ink pb-1 text-sm font-bold uppercase tracking-[0.2em]">
              Drop a line <IconArrowUR className="h-3.5 w-3.5" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
