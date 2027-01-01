import { cn } from "@/lib/utils";
export default function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="var(--ca-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={cn("h-8 w-8", className)} aria-hidden="true">
      <path d="M34 33 C 25 24, 15 21, 9 9" />
      <path d="M8 21 L 7 7 L 21 11" />
    </svg>
  );
}
