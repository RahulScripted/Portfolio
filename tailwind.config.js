export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper:          "#FBFAF5",
        "paper-warm":   "#F5F0E8",
        "paper-bright": "#FDFCF8",
        "paper-deep":   "#E8E0D0",
        ink:            "#16140F",
        "ink-soft":     "#6B6459",
        "ink-faint":    "#726B60",
        stamp:          "#A6382C",
        "stamp-bright": "#C0392B",
        rule:           "#D4C9BC",
        app:            "var(--color-app)",
        // Navoryn (shadcn) tokens; they only resolve inside .navoryn-theme.
        foreground:     "var(--foreground)",
        card:           { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
        muted:          { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
        primary:        { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
        accent:         "var(--accent)",
        destructive:    "var(--destructive)",
        border:         "var(--border)",
        ring:           "var(--ring)",
        line:           "var(--color-line)",
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Playfair Fallback"', "Georgia", "serif"],
        text:    ['"Playfair Display"', '"Playfair Fallback"', "Georgia", "serif"],
        gothic:  ['"Space Mono"', '"Mono Fallback"', "monospace"],
        mono:    ['"Space Mono"', '"Mono Fallback"', "monospace"],
        serif:   ['"Playfair Display"', '"Playfair Fallback"', "Georgia", "serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
      maxWidth: {
        "8xl": "1180px",
      },
    },
  },
  plugins: [],
};
