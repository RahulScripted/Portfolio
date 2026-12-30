import type { ReactNode } from "react";
import Reveal from "@/utilities/Reveal";
type Props = { color: string; textColor?: string; children: ReactNode };
export default function Label({ color, textColor = "var(--ca-ink)", children }: Props) {
  return (
    <Reveal>
      <span className="ca-display ca-torn inline-block -rotate-2 px-5 py-1.5 text-[34px] leading-none tracking-wide" style={{ background: color, color: textColor }}>
        {children}
      </span>
    </Reveal>
  );
}
