/** @type {import("tailwindcss").Config} */
const config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ca: {
          surface: "rgb(var(--ca-surface-rgb) / <alpha-value>)",
          ink: "rgb(var(--ca-ink-rgb) / <alpha-value>)",
          gray: "rgb(var(--ca-gray-rgb) / <alpha-value>)",
          chrome: "rgb(var(--ca-chrome-rgb) / <alpha-value>)",
          blue: "rgb(var(--ca-blue-rgb) / <alpha-value>)",
          cyan: "rgb(var(--ca-cyan-rgb) / <alpha-value>)",
          yellow: "rgb(var(--ca-yellow-rgb) / <alpha-value>)",
          "yellow-soft": "rgb(var(--ca-yellow-soft-rgb) / <alpha-value>)",
          pink: "rgb(var(--ca-pink-rgb) / <alpha-value>)",
          "pink-soft": "rgb(var(--ca-pink-soft-rgb) / <alpha-value>)",
          green: "rgb(var(--ca-green-rgb) / <alpha-value>)",
          mint: "rgb(var(--ca-mint-rgb) / <alpha-value>)",
          orange: "rgb(var(--ca-orange-rgb) / <alpha-value>)",
        },
        foreground: "var(--foreground)",
        card: { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
        muted: { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
        primary: { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
        destructive: "var(--destructive)",
        border: "var(--border)",
        ring: "var(--ring)",
      },
      fontFamily: {
        display: ["var(--font-handjet)", '"Arial Black"', "sans-serif"],
        mono: ["var(--font-dm-mono)", '"Mono Fallback"', "monospace"],
        hand: ["var(--font-hand)", '"Segoe Print"', "cursive"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
    },
  },
  plugins: [],
};
export default config;
