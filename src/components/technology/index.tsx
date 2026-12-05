import { IconFolder } from "./IconFolder";
import { TECH_CATEGORIES, folderIcons } from "@/types/stack";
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
        <p className="max-w-[640px] font-mono text-[13px] leading-relaxed text-ink-soft">
          Frontend engineer working across React.js, Next.js, React Native and TypeScript, with Redux Toolkit and
          TanStack Query for state, REST API integration, Jest and Playwright testing, Node.js and MongoDB on the
          backend, and AI-assisted development with OpenAI Codex, Claude, Kiro and Amazon Q.
        </p>
        <div className="grid w-full grid-cols-1 place-items-center gap-8 pt-16 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_CATEGORIES.map((cat) => {
            const icons = folderIcons(cat.tools);
            return (
              <IconFolder
                key={cat.no}
                title={`${cat.no}. ${cat.title}`}
                tags={icons.map((icon: { label: string }) => icon.label)}
                icons={icons}
                spread={70}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
