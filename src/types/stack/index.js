import react from "@assets/svgs/tech-stack/frontend/react.svg";
import nextjs from "@assets/svgs/tech-stack/frontend/nextdotjs.svg";
import typescript from "@assets/svgs/tech-stack/frontend/typescript.svg";
import javascript from "@assets/svgs/tech-stack/frontend/javascript.svg";
import redux from "@assets/svgs/tech-stack/frontend/redux.svg";
import tanstack from "@assets/svgs/tech-stack/frontend/tanstack.svg";
import tailwind from "@assets/svgs/tech-stack/frontend/tailwind-css.svg";
import gsap from "@assets/svgs/tech-stack/frontend/gsap.svg";
import reactnative from "@assets/svgs/tech-stack/mobile/reactnative.svg";
import expo from "@assets/svgs/tech-stack/mobile/expo-badge.svg";
import reactnavigation from "@assets/svgs/tech-stack/mobile/reactnavigation.svg";
import nodejs from "@assets/svgs/tech-stack/backend/nodejs.svg";
import express from "@assets/svgs/tech-stack/backend/express.svg";
import mongodb from "@assets/svgs/tech-stack/database/mongodb.svg";
import mysql from "@assets/svgs/tech-stack/database/mysql-light.svg";
import framer from "@assets/svgs/tech-stack/design/framer-light.svg";
import jest from "@assets/svgs/tech-stack/testing/jest.svg";
import lighthouse from "@assets/svgs/tech-stack/monitoring/lighthouse.svg";
import git from "@assets/svgs/tech-stack/devops/git.svg";
import github from "@assets/svgs/tech-stack/devops/github-light.svg";
import vercel from "@assets/svgs/tech-stack/devops/vercel-light.svg";
import postman from "@assets/svgs/tech-stack/api/postman.svg";

export const TOOL_ICONS = {
  "React.js": react,
  "Next.js": nextjs,
  TypeScript: typescript,
  JavaScript: javascript,
  "Redux Toolkit": redux,
  "TanStack Query": tanstack,
  "Tailwind CSS": tailwind,
  GSAP: gsap,
  "React Native": reactnative,
  Expo: expo,
  "React Navigation": reactnavigation,
  "Node.js": nodejs,
  "Express.js": express,
  MongoDB: mongodb,
  MySQL: mysql,
  "Framer Motion": framer,
  Jest: jest,
  Lighthouse: lighthouse,
  Git: git,
  GitHub: github,
  Vercel: vercel,
  Postman: postman,
};

export const TECH_CATEGORIES = [
  { no: "01", title: "Frontend Engineering", tools: ["React.js", "Next.js", "TypeScript", "JavaScript"] },
  { no: "02", title: "State & Styling", tools: ["Redux Toolkit", "TanStack Query", "Tailwind CSS", "TypeScript"] },
  { no: "03", title: "Mobile App Engineering", tools: ["React Native", "Expo", "React Navigation", "TypeScript"] },
  { no: "04", title: "Backend & Databases", tools: ["Node.js", "Express.js", "MongoDB", "MySQL"] },
  { no: "05", title: "Animation & Quality", tools: ["GSAP", "Framer Motion", "Jest", "Lighthouse"] },
  { no: "06", title: "Tooling & Deployment", tools: ["Git", "GitHub", "Vercel", "Postman"] },
];

// Every tool shown in a folder needs an icon.
for (const { tools } of TECH_CATEGORIES)
  for (const t of tools) console.assert(TOOL_ICONS[t], `Missing icon for ${t}`);
