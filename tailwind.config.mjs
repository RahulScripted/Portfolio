/** @type {import("tailwindcss").Config} */
const config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ca: {
          surface: "#FDFDFB", ink: "#191510", gray: "#857B69", chrome: "#ECE3D1",
          blue: "#2B57D6", cyan: "#B7C6EF", yellow: "#F7C948", "yellow-soft": "#F3E2AD",
          pink: "#FF4D8D", "pink-soft": "#FFC6DA", green: "#16B06A", mint: "#A9DFC6", orange: "#FF6A35",
        },
        foreground:     "var(--foreground)",
        card:           { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
        muted:          { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
        primary:        { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
        destructive:    "var(--destructive)",
        border:         "var(--border)",
        ring:           "var(--ring)",
      },
      fontFamily: {
        display: ["var(--font-handjet)", '"Arial Black"', "sans-serif"],
        mono:    ["var(--font-dm-mono)", '"Mono Fallback"', "monospace"],
        hand:    ["var(--font-hand)", '"Segoe Print"', "cursive"],
        sans:    ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
    },
  },
  plugins: [],
};
export default config;
