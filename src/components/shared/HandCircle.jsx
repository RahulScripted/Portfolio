// Hand-drawn red-pen ring around a short label, like "Exhibit B" on the project cards.
export default function HandCircle({ children, className = "" }) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-1.5 left-[calc(-10%_-_4px)] h-[calc(100%+12px)] w-[calc(120%+8px)]"
      >
        <path
          d="M10 24 C 8 10, 44 4, 76 7 C 104 10, 116 18, 112 28 C 108 38, 70 42, 40 39 C 16 37, 8 30, 12 20"
          fill="none"
          stroke="#A6382C"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </span>
  );
}
