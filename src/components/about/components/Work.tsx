import Link from "next/link";
import { careerEntries } from "@/lib/career";
import { TECH_CATEGORIES } from "@/lib/stack";
import { cn } from "@/lib/utils";
import Reveal from "@/utilities/Reveal";
import { BOX } from "../lib/styles";
import Label from "./Label";
const TOOLS = [...new Set(TECH_CATEGORIES.flatMap((c) => c.tools))].slice(0, 22);
export default function Work() {
  const job = careerEntries[0];
  return (
    <section id="work" className="pt-24">
      <Label color="var(--ca-blue)" textColor="#fff">Work</Label>
      <div className={cn(BOX, "mt-5 border-ca-blue")}>
        <Reveal>
          <p className="ca-mono text-xs font-bold uppercase tracking-[0.2em] text-ca-blue">{job.dateRange} · {job.type}</p>
          <h3 className="mt-2 font-sans text-3xl font-semibold tracking-tight">{job.role}</h3>
          <p className="mt-1 text-[15px] text-ca-ink/70">
            <a href={job.companyUrl} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">{job.company}</a> · {job.location}
          </p>
        </Reveal>
        <ul className="mt-6 space-y-3.5">
          {job.contributions.map((point) => (
            <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-ca-ink/80">
              <span className="mt-2 h-2 w-2 shrink-0 bg-ca-blue" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-2">
          {TOOLS.map((tool) => (
            <span key={tool} className="ca-mono border border-ca-ink/70 bg-white px-2.5 py-1 text-[11px] font-medium">{tool}</span>
          ))}
        </div>
        <Link href="/case-studies" className="ca-mono mt-8 inline-block border-b-2 border-ca-ink pb-1 text-xs font-bold uppercase tracking-[0.2em]">
          See the case studies
        </Link>
      </div>
    </section>
  );
}
