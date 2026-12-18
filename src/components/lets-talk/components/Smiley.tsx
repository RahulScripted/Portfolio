export default function Smiley({ className = "h-56 w-56" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#f0c246" stroke="#191510" strokeWidth="3" />
      <g className="ca-blink" style={{ transformOrigin: "60px 52px" }}>
        <rect x="40" y="38" width="10" height="26" rx="5" fill="#191510" />
        <rect x="70" y="38" width="10" height="26" rx="5" fill="#191510" />
      </g>
      <circle cx="33" cy="72" r="8" fill="#f28d6b" />
      <circle cx="87" cy="72" r="8" fill="#f28d6b" />
      <path d="M38 76 Q60 94 82 76" fill="none" stroke="#191510" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
