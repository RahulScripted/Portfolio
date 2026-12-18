import { cn } from "@/lib/utils";
export default function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))]", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#ff4d8d" />
      <circle cx="12" cy="12" r="11" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="8.4" cy="10" r="1.3" fill="#fff" />
      <circle cx="15.6" cy="10" r="1.3" fill="#fff" />
      <path d="M7.5 14c1.2 2.6 7.8 2.6 9 0" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
