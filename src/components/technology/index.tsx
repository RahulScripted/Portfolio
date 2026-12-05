import { IconFolder } from "./IconFolder";
import { TECH_CATEGORIES, TOOL_ICONS } from "@/types/stack";
import SectionHeader from "@components/shared/SectionHeader";

export default function Technology() {
  return (
    <section
      id="stack"
      className="scroll-mt-20 overflow-x-hidden py-14 sm:py-[76px] px-3 sm:px-5"
      style={{
        backgroundImage: "radial-gradient(circle, color-mix(in oklab, #16140f 4%, transparent) 0 1px, transparent 1.4px)",
        backgroundSize: "20px 13px",
        backgroundPosition: "-6px -1px",
      }}
    >
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader
          eyebrow="Evidence Board"
          title="The Engineering Stack"
          aside="Tools used to design, build, debug and ship production software."
        />
        <div className="grid w-full grid-cols-1 place-items-center gap-8 pt-16 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_CATEGORIES.map((cat) => (
            <IconFolder
              key={cat.no}
              title={`${cat.no}. ${cat.title}`}
              tags={cat.tools}
              icons={cat.tools.map((label) => ({ label, src: TOOL_ICONS[label as keyof typeof TOOL_ICONS] }))}
              spread={70}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
