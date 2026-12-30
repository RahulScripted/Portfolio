import Link from "next/link";
import { IconArrowUR } from "@/utilities/Icons";
import { BOX } from "../lib/styles";
import Label from "./Label";

export default function AboutOutro() {
  return (
    <div className="ca-grid relative overflow-x-clip">
      <div className="site-container site-container--about pb-24">
        <section id="case-studies" className="pt-8">
          <Label color="var(--ca-yellow)">Case studies</Label>
          <div className={`${BOX} mt-5 border-ca-yellow`}>
            <h2 className="font-sans text-3xl font-semibold tracking-tight">A closer look at what I&apos;ve built.</h2>
            <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-ca-ink/80">
              Look beyond the final interface to explore the problems, technical decisions, and engineering behind my projects.
            </p>
            <Link
              href="/case-studies"
              className="ca-mono mt-7 inline-flex items-center gap-2 border-b-2 border-ca-ink pb-1 text-xs font-bold uppercase tracking-[0.2em]"
            >
              Explore the case studies <IconArrowUR className="h-3 w-3" />
            </Link>
          </div>
        </section>

        <section id="about-closing" className="pt-20">
          <Label color="var(--ca-pink)">What&apos;s next</Label>
          <div className={`${BOX} mt-5 border-ca-pink`}>
            <h2 className="font-sans text-3xl font-semibold tracking-tight">Good products don&apos;t happen by accident.</h2>
            <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-ca-ink/80">
              They come from thoughtful decisions, attention to detail, and a willingness to keep improving. I&apos;m always
              glad to meet people who care about building meaningful digital experiences.
            </p>
            <Link
              href="/contact"
              className="ca-mono mt-7 inline-flex items-center gap-2 border-b-2 border-ca-ink pb-1 text-xs font-bold uppercase tracking-[0.2em]"
            >
              Let&apos;s build something meaningful <IconArrowUR className="h-3 w-3" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
