import { cn } from "@/lib/utils";
import Arrow from "@/utilities/Arrow";
import { PHOTOS } from "@/lib/photos";
import Polaroid from "@/utilities/Polaroid";
import Reveal from "@/utilities/Reveal";
import Sticky from "@/utilities/Sticky";
import { BIO_BODY, BIO_LEAD, BIO_NOTES } from "../data/about";
import { BOX } from "../lib/styles";
import Label from "./Label";
export default function MainBio() {
  return (
    <section id="main-bio" className="relative pt-24">
      <Label color="var(--ca-yellow)">Main bio</Label>
      <div className={cn(BOX, "mt-5 border-ca-yellow")}>
        <Reveal className="pr-0 sm:pr-48">
          <p className="ca-hand text-[clamp(26px,3vw,38px)] leading-[1.3]">{BIO_LEAD}</p>
        </Reveal>
        <div className="mt-6 max-w-[600px] space-y-4 text-[16px] leading-relaxed text-ca-ink/80">
          {BIO_BODY.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Sticky rotate={-2} tape className="mt-8 max-w-[580px] px-5 py-5 font-sans text-[16px] leading-relaxed">
          {BIO_NOTES[0]}
        </Sticky>
        <Sticky rotate={-2.5} className="ml-14 mt-6 max-w-[450px] px-5 py-5 font-sans text-[16px] leading-relaxed">
          {BIO_NOTES[1]}
        </Sticky>
        <div className="absolute -top-4 right-8 hidden w-[190px] sm:block">
          <Polaroid {...PHOTOS.portrait} rotate={5} sizes="190px" priority />
          <Arrow className="absolute -left-10 bottom-3 h-9 w-9 -scale-x-100 rotate-[200deg]" />
          <span className="absolute -left-4 bottom-1 h-3.5 w-10 rounded-full bg-ca-yellow shadow-[0_2px_6px_rgba(25,21,16,0.25)]" />
        </div>
      </div>
    </section>
  );
}
