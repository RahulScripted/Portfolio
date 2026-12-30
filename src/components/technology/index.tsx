import { TECH_CATEGORIES, folderIcons } from "@/lib/stack";
import SectionHeader from "@/utilities/SectionHeader";
import Reveal from "@/utilities/Reveal";
import { IconFolder } from "./components/IconFolder";

export default function Technology() {
  return (
    <section
      id="stack"
      className="ca-grid scroll-mt-20 overflow-x-hidden py-14 sm:py-[76px]"
    >
      <div className="site-container site-container--about">
        <SectionHeader
          eyebrow="Toolkit"
          title="Technologies & Tools"
          aside="The tools I use to turn ideas into working products."
        />
        <Reveal>
          <p className="max-w-4xl font-mono text-[13px] leading-relaxed text-ca-gray">
            Full-stack across React, Next.js, React Native, Node.js, Express, PostgreSQL, MongoDB, and Redis — paired
            with real-time WebSockets, testing, DevOps, security, and AI integration.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="grid w-full grid-cols-1 place-items-center gap-8 pt-16 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_CATEGORIES.map((cat) => {
            const icons = folderIcons(cat.tools);
            return (
              <IconFolder
                key={cat.no}
                title={`${cat.no}. ${cat.title}`}
                tags={cat.tools}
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
