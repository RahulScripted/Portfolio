import type { StaticImageData } from "next/image";
import figma from "@/asset/svgs/tech-stack/design/figma.svg";
import css3 from "@/asset/svgs/css3.svg";
import gsap from "@/asset/svgs/tech-stack/frontend/gsap.svg";
import framer from "@/asset/svgs/tech-stack/design/framer-light.svg";
import react from "@/asset/svgs/tech-stack/frontend/react.svg";
import nextjs from "@/asset/svgs/tech-stack/frontend/nextdotjs.svg";
import typescript from "@/asset/svgs/tech-stack/frontend/typescript.svg";
import javascript from "@/asset/svgs/tech-stack/frontend/javascript.svg";
import tailwind from "@/asset/svgs/tech-stack/frontend/tailwind-css.svg";
import reactnative from "@/asset/svgs/tech-stack/mobile/reactnative.svg";
import expo from "@/asset/svgs/tech-stack/mobile/expo-badge.svg";
import reactnavigation from "@/asset/svgs/tech-stack/mobile/reactnavigation.svg";
import redux from "@/asset/svgs/tech-stack/frontend/redux.svg";
import tanstack from "@/asset/svgs/tech-stack/frontend/tanstack.svg";
import postman from "@/asset/svgs/tech-stack/api/postman.svg";
import jest from "@/asset/svgs/tech-stack/testing/jest.svg";
import playwright from "@/asset/svgs/tech-stack/testing/playwright.svg";
import openai from "@/asset/svgs/tech-stack/ai/chatgpt-dark.svg";
import claude from "@/asset/svgs/tech-stack/ai/claude.svg";
import kiro from "@/asset/svgs/tech-stack/ai/kiro.svg";
import aws from "@/asset/svgs/tech-stack/devops/amazon-web-services-light.svg";
import nodejs from "@/asset/svgs/tech-stack/backend/nodejs.svg";
import express from "@/asset/svgs/tech-stack/backend/express.svg";
import mongodb from "@/asset/svgs/tech-stack/database/mongodb.svg";
import mysql from "@/asset/svgs/tech-stack/database/mysql-light.svg";
import git from "@/asset/svgs/tech-stack/devops/git.svg";
import github from "@/asset/svgs/tech-stack/devops/github-light.svg";

export const TOOL_ICONS: Record<string, StaticImageData> = {
  Figma: figma,
  GSAP: gsap,
  "Framer Motion": framer,
  "React.js": react,
  "Next.js": nextjs,
  TypeScript: typescript,
  "JavaScript (ES6+)": javascript,
  "Tailwind CSS": tailwind,
  CSS3: css3,
  "React Native": reactnative,
  Expo: expo,
  "React Navigation": reactnavigation,
  "Redux Toolkit": redux,
  "TanStack Query": tanstack,
  "React Hooks": react,
  Postman: postman,
  "REST APIs": postman,
  Jest: jest,
  Playwright: playwright,
  "OpenAI Codex": openai,
  Claude: claude,
  "LLM Integration": claude,
  Kiro: kiro,
  "Amazon Q": aws,
  "Node.js": nodejs,
  "Express.js": express,
  MongoDB: mongodb,
  MySQL: mysql,
  Git: git,
  GitHub: github,
  "GitHub Actions": github,
};

export const TECH_CATEGORIES: { no: string; title: string; tools: string[] }[] = [
  {
    no: "01",
    title: "Frontend Development",
    tools: ["React.js", "Next.js", "React Native", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    no: "02",
    title: "State Management & UI",
    tools: ["Redux Toolkit", "TanStack Query", "React Hooks", "Context API", "Recharts", "Responsive Design"],
  },
  {
    no: "03",
    title: "Real-Time & API Integration",
    tools: ["WebSockets", "REST APIs", "JSON", "Authentication", "JWT", "RBAC", "Error Handling"],
  },
  {
    no: "04",
    title: "Backend & Databases",
    tools: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    no: "05",
    title: "Testing & Quality",
    tools: ["Playwright", "Jest", "Vitest", "React Testing Library", "Unit Testing", "Integration Testing", "E2E Testing"],
  },
  {
    no: "06",
    title: "DevOps & Tools",
    tools: ["Docker", "Git", "GitHub Actions", "Postman", "Figma", "CI/CD", "Agile/Scrum", "PWA"],
  },
  {
    no: "07",
    title: "Security & AI Integration",
    tools: ["AES-256-GCM", "TOTP", "API Security", "Gemini API", "LLM Integration", "AI Guardrails"],
  },
];

export const folderIcons = (tools: string[]) =>
  tools.filter((label) => TOOL_ICONS[label]).slice(0, 4).map((label) => ({ label, src: TOOL_ICONS[label] }));

for (const { title, tools } of TECH_CATEGORIES)
  console.assert(folderIcons(tools).length > 0, `No logo for ${title}`);
