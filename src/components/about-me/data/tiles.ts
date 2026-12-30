export type SkillPill = { label: string; bg: string; rotate: number };

export const SKILL_PILLS: SkillPill[] = [
  { label: "Full-Stack", bg: "var(--ca-yellow-soft)", rotate: -2 },
  { label: "React & Next.js", bg: "var(--ca-surface)", rotate: 1.5 },
  { label: "Node.js & Express", bg: "var(--ca-mint)", rotate: -1.5 },
  { label: "TypeScript", bg: "var(--ca-cyan)", rotate: 2 },
  { label: "Postgres & MongoDB", bg: "var(--ca-pink-soft)", rotate: -1 },
  { label: "WebSockets & AI", bg: "var(--ca-yellow)", rotate: 1.5 },
];

export const BIO =
  "I'm a Full-Stack Software Engineer who combines strong engineering fundamentals with a product mindset to build scalable APIs, real-time systems, and intuitive interfaces.";