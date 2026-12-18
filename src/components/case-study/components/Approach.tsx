import type { CaseStudy } from "@/types/content";
import Block from "./Block";
export default function Approach({ study }: { study: CaseStudy }) {
  const { decide, build } = study.sections;
  return (
    <Block title="my approach">
      <p>{decide.description}</p>
      <ul className="space-y-2">
        {decide.options.map((o) => (
          <li key={o.title} className="flex gap-3 border-l-4 border-ca-ink/20 pl-4">
            <span>
              <b className="text-ca-ink">{o.title}</b> <span className="ca-mono ml-1 text-[11px] font-bold uppercase text-ca-blue">{o.status}</span>
              <br />
              {o.reason}
            </span>
          </li>
        ))}
      </ul>
      <p>{build.description}</p>
      <div className="flex flex-wrap gap-2">
        {study.stack.map((t) => (
          <span key={t} className="ca-mono border border-ca-ink/70 bg-white px-2.5 py-1 text-[11px] font-medium">{t}</span>
        ))}
      </div>
      <dl className="space-y-4 pt-2">
        {build.engineeringDecisions.map((d) => (
          <div key={d.question}>
            <dt className="font-semibold text-ca-ink">{d.question}</dt>
            <dd className="mt-1">{d.answer}</dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}
