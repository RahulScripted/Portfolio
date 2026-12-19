import { caseStudies } from "@/lib/caseStudies";
import Cover from "@/utilities/Cover";
import Reveal from "@/utilities/Reveal";
import Tape from "@/utilities/Tape";
import Approach from "./components/Approach";
import Challenge from "./components/Challenge";
import NextProject from "./components/NextProject";
import Note from "./components/Note";
import Results from "./components/Results";
// `index` must be a valid position in caseStudies; the route checks this before rendering.
export default function CaseStudy({ index }: { index: number }) {
  const s = caseStudies[index];
  const nextIndex = (index + 1) % caseStudies.length;
  return (
    <article className="ca-grid relative pb-32 pt-16">
      <div className="mx-auto flex max-w-[1265px] flex-col justify-between gap-8 px-4 sm:px-[80px] lg:flex-row lg:items-start">
        <Reveal>
          <span className="block h-3.5 w-3.5 rounded-full bg-ca-ink" aria-hidden="true" />
          <h1 className="ca-display mt-5 text-[clamp(56px,8.4vw,120px)] leading-[0.95]">{s.title}</h1>
        </Reveal>
        <div className="flex flex-wrap gap-4 lg:max-w-[520px] lg:justify-end">
          <Note label="Role" value={s.role} color="#b0bfe8" delay={0.1} />
          <Note label="Timeline" value={s.timeline} color="var(--ca-yellow-soft)" delay={0.2} />
          <Note label="Category" value={s.category} color="var(--ca-mint)" delay={0.3} />
        </div>
      </div>
      <Reveal className="relative mx-auto mt-10 max-w-[1265px] px-4 sm:px-[80px]">
        <div className="relative">
          <Tape color="rgba(255,255,255,0.8)" className="absolute left-[15%] top-0 z-10 w-24 -translate-y-1/2 -rotate-[4deg]" />
          <Tape color="rgba(255,255,255,0.8)" className="absolute right-[15%] top-0 z-10 w-24 -translate-y-1/2 rotate-[4deg]" />
          <div className="aspect-[16/9] border-[4px] border-ca-ink">
            <Cover image={s.image} title={s.shortTitle} caption={s.category} sizes="(min-width: 1265px) 1105px, 100vw" />
          </div>
        </div>
      </Reveal>
      <Challenge study={s} />
      <Approach study={s} />
      <Results study={s} />
      <NextProject study={caseStudies[nextIndex]} index={nextIndex} />
    </article>
  );
}
