export default function Underline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={className ?? "mt-1 h-3 w-20"} aria-hidden="true">
      <path d="M3 4c18-3 40-3 58 0" />
      <path d="M9 9c14-2.5 32-2.5 46 0" />
    </svg>
  );
}
