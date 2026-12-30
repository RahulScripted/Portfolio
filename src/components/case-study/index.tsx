import Link from "next/link";
import { caseStudies } from "@/lib/caseStudies";
import Reveal from "@/utilities/Reveal";
import Tape from "@/utilities/Tape";
import Approach from "./components/Approach";
import Challenge from "./components/Challenge";
import NextProject from "./components/NextProject";
import Note from "./components/Note";
import Results from "./components/Results";
import AISaasDiagram from "./diagrams/AISaasDiagram";
import FintechDiagram from "./diagrams/FintechDiagram";
import FintechModernizationDiagram from "./diagrams/FintechModernizationDiagram";
import TemplateManagementDiagram from "./diagrams/TemplateManagementDiagram";

const DIAGRAMS: Record<string, () => React.JSX.Element> = {
  "template-management": TemplateManagementDiagram,
  "ai-powered-saas": AISaasDiagram,
  "fintech-customer-platform": FintechDiagram,
  "fintech-modernization": FintechModernizationDiagram,
};
// `index` must be a valid position in caseStudies; the route checks this before rendering.
export default function CaseStudy({ index }: { index: number }) {
  const s = caseStudies[index];
  const nextIndex = (index + 1) % caseStudies.length;
  const Diagram = DIAGRAMS[s.id];
  return (
    <article className="ca-grid relative pb-32 pt-10">
      <div className="site-container mb-8">
        <Link
          href="/case-studies"
          className="ca-mono group inline-flex items-center gap-2 border-2 border-ca-ink bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ca-ink shadow-[3px_3px_0_#191510] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0"
        >
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          Back to Case Studies
        </Link>
      </div>
      <div className="site-container flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
        <Reveal>
          <h1 className="ca-display text-[clamp(38px,10vw,120px)] leading-[0.95] break-words">{s.title}</h1>
        </Reveal>
        <div className="flex flex-wrap gap-4 lg:max-w-[520px] lg:justify-end">
          <Note label="Role" value={s.role} color="#b0bfe8" delay={0.1} />
          <Note label="Timeline" value={s.timeline} color="var(--ca-yellow-soft)" delay={0.2} />
          <Note label="Category" value={s.category} color="var(--ca-mint)" delay={0.3} />
        </div>
      </div>
      <Reveal className="site-container relative mt-10">
        <div className="relative">
          <Tape color="rgba(255,255,255,0.8)" className="absolute left-[15%] top-0 z-10 w-24 -translate-y-1/2 -rotate-[4deg]" />
          <Tape color="rgba(255,255,255,0.8)" className="absolute right-[15%] top-0 z-10 w-24 -translate-y-1/2 rotate-[4deg]" />
          <div className="overflow-x-auto border-[4px] border-ca-ink bg-ca-surface/70 py-4 sm:py-8">
            {Diagram && <Diagram />}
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
