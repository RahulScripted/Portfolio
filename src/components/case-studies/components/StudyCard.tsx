import Link from "next/link";
import { pad } from "@/lib/site";
import type { CaseStudy } from "@/types/content";
import Cover from "@/utilities/Cover";
const TAB = "polygon(0 0, 62% 0, 100% 100%, 0 100%)";
export default function StudyCard({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <Link href={`/case-studies/${study.id}`} className="group block" aria-label={`See ${study.title}`}>
      <div className="relative">
        <div className="flex h-[62px] w-[170px] items-center bg-[#e3d9c5] pl-9" style={{ clipPath: TAB }}>
          <span className="block h-3 w-3 rounded-full bg-ca-ink" />
        </div>
        <div className="bg-[#e3d9c5] p-5 transition-transform duration-300 group-hover:-translate-y-1">
          <div className="aspect-[16/10]">
            <Cover image={study.image} title={study.shortTitle} caption={study.category} />
          </div>
        </div>
      </div>
      <p className="ca-mono mt-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-ca-ink/60">Case Study {pad(index + 1)} | {study.category}</p>
      <h2 className="mt-2 text-center font-sans text-[clamp(24px,6vw,44px)] font-semibold tracking-tight">{study.title}</h2>
    </Link>
  );
}
