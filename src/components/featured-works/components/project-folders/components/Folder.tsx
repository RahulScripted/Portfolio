import Link from "next/link";
import { pad } from "@/lib/site";
import type { CaseStudy } from "@/types/content";
import { IconArrowUR } from "@/utilities/Icons";
import Cover from "@/utilities/Cover";
import Tape from "@/utilities/Tape";
import { FOLDER_COLORS, TAB_FIRST, TAB_OTHER } from "../data/folders";
export default function Folder({ study, index }: { study: CaseStudy; index: number }) {
  const c = FOLDER_COLORS[index % FOLDER_COLORS.length];
  const first = index === 0;
  return (
    <div className="relative" style={{ marginTop: first ? 0 : -72, zIndex: index + 1 }}>
      <div
        className={
          first
            ? "ca-mono inline-flex h-[72px] w-[306px] items-center pl-[38px] text-sm font-bold uppercase tracking-[0.22em]"
            : "ca-mono mx-auto flex h-[72px] w-[378px] max-w-[80%] items-center justify-center text-sm font-bold uppercase tracking-[0.22em]"
        }
        style={{ background: c.bg, color: c.fg, clipPath: first ? TAB_FIRST : TAB_OTHER }}
      >
        ✦&nbsp;&nbsp;Project {pad(index + 1)}
      </div>
      <div className="relative grid min-h-[384px] gap-8 px-8 pb-24 pt-14 md:grid-cols-2 md:gap-0 md:px-14" style={{ background: c.bg, color: c.fg }}>
        <div className="flex flex-col items-start">
          <span className="mb-6 block h-3 w-3 rounded-full" style={{ background: c.fg }} aria-hidden="true" />
          <h3 className="font-sans text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">{study.shortTitle}</h3>
          <p className="mt-4 max-w-md text-base opacity-80">{study.description}</p>
          <Link href={`/case-studies/${study.id}`} className="ca-mono mt-8 inline-flex items-center gap-2 border-b-2 pb-1 text-xs font-bold uppercase tracking-[0.2em]" style={{ borderColor: c.fg }}>
            View project <IconArrowUR className="h-3 w-3" />
          </Link>
        </div>
        <div className="relative md:pl-4">
          <Tape color={c.tape} className="absolute -left-2 -top-4 z-10 w-24 -rotate-6" />
          <Tape color={c.tape} className="absolute -right-2 -top-4 z-10 w-24 rotate-6" />
          <div className="aspect-[16/10] border-4 border-[#f4f4f2] bg-[#f4f4f2]">
            <Cover image={study.image} title={study.shortTitle} caption={study.category} />
          </div>
        </div>
      </div>
    </div>
  );
}
