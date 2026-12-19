// The RG logo — same mark as the favicon and GitHub avatar.
export default function RGLogo({ className = "h-56 w-56" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-label="RG"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Orange circle background */}
      <circle cx="50" cy="50" r="48" fill="#FF6A35" />
      {/* White ring */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="#fff" strokeWidth="3" />
      {/* RG monogram */}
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
