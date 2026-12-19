import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
type Props = { color?: string; className?: string; style?: CSSProperties };
export default function Tape({ color = "var(--ca-yellow-soft)", className, style }: Props) {
  return <span aria-hidden="true" className={cn("ca-tape-strip relative block h-6 w-16", className)} style={{ background: color, ...style }} />;
}
