import type { ReactNode } from "react";
import Reveal from "@/utilities/Reveal";
import Underline from "@/utilities/Underline";
type Props = { eyebrow: string; title: string; updated?: string; children: ReactNode };
export default function LegalLayout({ eyebrow, title, updated, children }: Props) {
  return (
    <div className="ca-grid">
      <div className="mx-auto w-full max-w-[880px] px-4 pb-32 pt-16">
        <Reveal>
          <p className="ca-hand text-2xl">{eyebrow}</p>
          <Underline />
          <h1 className="ca-display mt-3 text-[clamp(56px,8.4vw,120px)] leading-[0.95]">{title}</h1>
          {updated && <p className="ca-mono mt-4 text-xs font-bold uppercase tracking-[0.2em] text-ca-ink/60">Last updated · {updated}</p>}
        </Reveal>
        <div className="mt-10 space-y-10 text-[17px] leading-relaxed text-ca-ink/80">{children}</div>
      </div>
    </div>
  );
}
