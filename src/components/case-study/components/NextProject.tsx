import Link from "next/link";
import { pad } from "@/lib/site";
import type { CaseStudy } from "@/types/content";
import { IconArrowUR } from "@/utilities/Icons";
import Reveal from "@/utilities/Reveal";
export default function NextProject({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <Reveal className="mx-auto mt-24 max-w-[1265px] px-4 text-center sm:px-[80px]">
      <p className="ca-hand text-2xl">more projects</p>
      <Link href={`/case-studies/${study.id}`} className="group mt-4 inline-block">
        <span className="ca-mono text-xs font-bold uppercase tracking-[0.2em] text-ca-ink/60">Project {pad(index + 1)}</span>
        <span className="mt-2 flex items-center justify-center gap-3 font-sans text-[clamp(30px,4vw,56px)] font-semibold tracking-tight">
          {study.title} <IconArrowUR className="h-7 w-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
      </Link>
    </Reveal>
  );
}
