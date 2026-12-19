import { cn } from "@/lib/utils";
export default function Logo({ className = "h-8 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 100" className={cn("overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))]", className)} aria-hidden="true">
      <rect x="2" y="2" width="108" height="96" rx="10" fill="#ff6a35" />
      <rect x="2" y="2" width="108" height="96" rx="10" fill="none" stroke="#fff" strokeWidth="3" />
      <text
        x="56"
        y="67"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="49"
        fontWeight="900"
        letterSpacing="-3"
        fill="#fff"
      >
        RG
      </text>
    </svg>
  );
}
