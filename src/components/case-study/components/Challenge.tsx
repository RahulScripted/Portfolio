import type { CaseStudy } from "@/types/content";
import Tape from "@/utilities/Tape";
import Block from "./Block";
export default function Challenge({ study }: { study: CaseStudy }) {
  const { question, investigate } = study.sections;
  return (
    <Block title="the challenge">
      <p className="font-semibold text-ca-ink">{study.question}</p>
      <p>{question.description}</p>
      <p>{investigate.description}</p>
      <ul className="grid gap-x-5 gap-y-7 pt-3 sm:grid-cols-2">
        {investigate.findings.map((f, i) => (
          <li key={f.title} className="relative bg-ca-yellow-soft/70 p-4 pt-6 shadow-[2px_3px_8px_rgba(25,21,16,0.12)]">
            <Tape
              color="rgba(255,255,255,0.75)"
              className={`absolute left-1/2 top-0 z-10 h-5 w-16 -translate-x-1/2 -translate-y-1/2 ${i % 2 === 0 ? "-rotate-[3deg]" : "rotate-[3deg]"}`}
            />
            <p className="font-semibold text-ca-ink">{f.title}</p>
            <p className="mt-1 text-[15px]">{f.description}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
