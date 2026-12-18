import type { CaseStudy } from "@/types/content";
import Block from "./Block";
export default function Challenge({ study }: { study: CaseStudy }) {
  const { question, investigate } = study.sections;
  return (
    <Block title="the challenge">
      <p className="font-semibold text-ca-ink">{study.question}</p>
      <p>{question.description}</p>
      <p>{investigate.description}</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {investigate.findings.map((f) => (
          <li key={f.title} className="bg-ca-yellow-soft/70 p-4 shadow-[2px_3px_8px_rgba(25,21,16,0.12)]">
            <p className="font-semibold text-ca-ink">{f.title}</p>
            <p className="mt-1 text-[15px]">{f.description}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
