import type { CaseStudy } from "@/types/content";
import { METRIC_COLORS } from "../data/notes";
import Block from "./Block";
export default function Results({ study }: { study: CaseStudy }) {
  const { result, learn } = study.sections;
  return (
    <Block title="the results">
      <p>{result.description}</p>
      <ul className="list-disc space-y-1.5 pl-5">
        {result.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <div className="grid gap-4 pt-2 sm:grid-cols-3">
        {result.metrics.map((m, i) => (
          <div key={m.label} className="border-2 border-ca-ink p-4 shadow-[4px_4px_0_#191510]" style={{ background: METRIC_COLORS[i % METRIC_COLORS.length] }}>
            <p className="font-sans text-2xl font-semibold text-ca-ink">{m.value}</p>
            <p className="ca-mono mt-1 text-[11px] font-bold uppercase tracking-wider text-ca-ink/70">{m.label}</p>
          </div>
        ))}
      </div>
      <p className="pt-2">
        <b className="text-ca-ink">{learn.title}.</b> {learn.description}
      </p>
    </Block>
  );
}
