import type { CaseStudy } from "@/types/content";
import Block from "./Block";
import DecisionsAccordion from "./DecisionsAccordion";
export default function Approach({ study }: { study: CaseStudy }) {
  const { decide, build } = study.sections;
  return (
    <Block title="my approach">
      <p>{decide.description}</p>
      <ul className="space-y-3">
        {decide.options.map((o) => {
          const isRejected = o.status === "rejected";
          return (
            <li
              key={o.title}
              className={`flex gap-3 border-l-4 pl-4 ${isRejected ? "border-red-500" : "border-ca-green"}`}
            >
              <span>
                <span className="inline-flex flex-wrap items-center gap-2">
                  <b className="text-ca-ink">{o.title}</b>
                  <span
                    className={`ca-mono inline-block rounded-sm border px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider ${
                      isRejected
                        ? "border-red-500 bg-red-100 text-red-700"
                        : "border-ca-green bg-ca-mint text-ca-ink"
                    }`}
                  >
                    {o.status}
                  </span>
                </span>
                <br />
                {o.reason}
              </span>
            </li>
          );
        })}
      </ul>
      <p>{build.description}</p>
      <div className="flex flex-wrap gap-2">
        {study.stack.map((t) => (
          <span key={t} className="ca-mono border border-ca-ink/70 bg-white px-2.5 py-1 text-[11px] font-medium">{t}</span>
        ))}
      </div>
      <DecisionsAccordion items={build.engineeringDecisions} />
    </Block>
  );
}
