import { TECH_CATEGORIES, folderIcons } from "@/lib/stack";
import SectionHeader from "@/utilities/SectionHeader";
import Reveal from "@/utilities/Reveal";
import { IconFolder } from "./components/IconFolder";

export default function Technology() {
  return (
    <section
      id="stack"
      className="ca-grid scroll-mt-20 overflow-x-hidden px-3 py-14 sm:px-5 sm:py-[76px]"
    >
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader
          eyebrow="Evidence Board"
          title="The Engineering Stack"
          aside="Tools used to design, build, debug and ship production software."
        />
        <Reveal>
          <p className="max-w-4xl font-mono text-[13px] leading-relaxed text-ca-gray">
            Frontend engineer working across React.js, Next.js, React Native and TypeScript, with Redux Toolkit and
            TanStack Query for state, REST API integration, Jest and Playwright testing, Node.js and MongoDB on the
            backend, and AI-assisted development with OpenAI Codex, Claude, Kiro and Amazon Q.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="grid w-full grid-cols-1 place-items-center gap-8 pt-16 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_CATEGORIES.map((cat) => {
            const icons = folderIcons(cat.tools);
            return (
              <IconFolder
                key={cat.no}
                title={`${cat.no}. ${cat.title}`}
                tags={icons.map((icon) => icon.label)}
                icons={icons}
                spread={70}
              />
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
