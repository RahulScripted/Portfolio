import type { CaseStudy } from "@/types/content";
import { METRIC_COLORS } from "../data/notes";
import Block from "./Block";
export default function Results({ study }: { study: CaseStudy }) {
  const { result } = study.sections;
  return (
    <Block title="the results">
      <p>{result.description}</p>
      <ul className="list-disc space-y-1.5 pl-5">
        {result.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <div className="grid gap-4 pt-2 sm:grid-cols-3">
        {result.metrics.map((m, i) => {
          const bg = METRIC_COLORS[i % METRIC_COLORS.length];
          const isYellow = bg === "var(--ca-yellow)";
          return (
            <div key={m.label} className="border-2 border-ca-ink p-4" style={{ background: bg }}>
              <p className={isYellow ? "font-sans text-2xl font-semibold text-[#0e0e11]" : "font-sans text-2xl font-semibold text-ca-ink"}>{m.value}</p>
              <p className={isYellow ? "ca-mono mt-1 text-[11px] font-bold uppercase tracking-wider text-[#0e0e11]/75" : "ca-mono mt-1 text-[11px] font-bold uppercase tracking-wider text-ca-ink/70"}>{m.label}</p>
            </div>
          );
        })}
      </div>
    </Block>
  );
}
