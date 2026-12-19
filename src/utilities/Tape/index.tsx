import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
type Props = { color?: string; className?: string; style?: CSSProperties };
export default function Tape({ color = "var(--ca-yellow-soft)", className, style }: Props) {
  const { background, ...positionStyle } = style ?? {};
  return (
    <span aria-hidden="true" className={cn("ca-tape-strip block h-6 w-16", className)} style={positionStyle}>
      <span className="ca-tape-strip__surface relative block h-full w-full" style={{ background: background ?? color }} />
    </span>
  );
}
