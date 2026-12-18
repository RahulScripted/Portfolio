import type { ReactNode } from "react";
export default function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="ca-hand text-[clamp(28px,3vw,38px)] text-ca-ink">{heading}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
