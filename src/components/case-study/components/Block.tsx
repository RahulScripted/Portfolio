import type { ReactNode } from "react";
import Reveal from "@/utilities/Reveal";
export default function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="mx-auto w-full max-w-[880px] px-4 pt-16">
      <h2 className="ca-hand text-[clamp(28px,3vw,38px)]">{title}</h2>
      <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ca-ink/80">{children}</div>
    </Reveal>
  );
}
