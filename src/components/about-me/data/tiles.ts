// SVG icon paths for each tile (no emoji dependency).
export type Tile = { bg: string; icon: string; label: string };

export const TILES: Tile[] = [
  {
    bg: "var(--ca-yellow)",
    label: "Code",
    // </> code tag
    icon: `<path stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M14 8 8 14l6 6M22 8l6 6-6 6"/>`,
  },
  {
    bg: "var(--ca-yellow)",
    label: "Sparkles",
    // four-point star / sparkle
    icon: `<path fill="currentColor" d="M24 4l2.5 8.5 8.5 2.5-8.5 2.5L24 26l-2.5-8.5L13 15l8.5-2.5L24 4zM8 28l1.5 5 5 1.5-5 1.5L8 41l-1.5-5L1 34.5l5-1.5L8 28z"/>`,
  },
  {
    bg: "var(--ca-green)",
    label: "Design",
    // pencil / edit
    icon: `<path stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M30 10l6 6-20 20H10v-6L30 10z"/>`,
  },
  {
    bg: "var(--ca-green)",
    label: "Palette",
    // paint palette circle dots
    icon: `<circle cx="24" cy="24" r="17" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="17" cy="20" r="2.5" fill="currentColor"/><circle cx="31" cy="20" r="2.5" fill="currentColor"/><circle cx="24" cy="16" r="2.5" fill="currentColor"/><circle cx="19" cy="29" r="2.5" fill="currentColor"/><circle cx="29" cy="29" r="2.5" fill="currentColor"/>`,
  },
  {
    bg: "var(--ca-pink)",
    label: "Rocket",
    // rocket
    icon: `<path stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M24 8c0 0-10 8-10 20h4l-2 8h16l-2-8h4c0-12-10-20-10-20zM20 28h8"/><path fill="currentColor" d="M21 36h6l-1 4h-4z"/>`,
  },
  {
    bg: "var(--ca-pink)",
    label: "Puzzle",
    // puzzle piece
    icon: `<path stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M10 14h4V10h12v12h-4v4H10V14z"/>`,
  },
];

export const WAVY =
  "polygon(0 6%, 5% 0, 12% 5%, 20% 0, 30% 5%, 40% 0, 50% 5%, 60% 0, 70% 5%, 80% 0, 90% 5%, 100% 0, 96% 25%, 100% 50%, 96% 75%, 100% 100%, 90% 95%, 80% 100%, 70% 95%, 60% 100%, 50% 95%, 40% 100%, 30% 95%, 20% 100%, 10% 95%, 0 100%, 4% 75%, 0 50%, 4% 25%)";

export const BIO =
  "Rahul Goswami is a frontend engineer who turns gnarly requirements into clean, scalable interfaces. He brings strong fundamentals and a product-focused mindset to every build, so the code makes sense and the experience feels right.";
