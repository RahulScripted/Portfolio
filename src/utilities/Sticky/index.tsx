import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import Tape from "@/utilities/Tape";
type Props = { color?: string; rotate?: number; className?: string; children: ReactNode; tape?: boolean; style?: CSSProperties };
export default function Sticky({ color = "var(--ca-yellow-soft)", rotate = 0, className, children, tape, style }: Props) {
  return (
    <div className={cn("ca-hand relative shadow-[2px_3px_8px_rgba(25,21,16,0.18)]", className)} style={{ background: color, transform: `rotate(${rotate}deg)`, ...style }}>
      {tape && (
        <>
          <Tape color="var(--ca-yellow-soft)" className="absolute -left-3 -top-2 z-10 -rotate-[35deg]" />
          <Tape color="var(--ca-pink-soft)" className="absolute -right-3 -top-2 z-10 rotate-[35deg]" />
        </>
      )}
      {children}
    </div>
  );
}
