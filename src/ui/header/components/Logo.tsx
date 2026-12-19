import { cn } from "@/lib/utils";
export default function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))]", className)} aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#ff6a35" />
      <circle cx="50" cy="50" r="48" fill="none" stroke="#fff" strokeWidth="3" />
      <text
        x="50"
        y="68"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="52"
        fontWeight="900"
        letterSpacing="-2"
        fill="#fff"
      >
        RG
      </text>
    </svg>
  );
}
