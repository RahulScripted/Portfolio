import figma from "@assets/svgs/tech-stack/design/figma.svg";
import gsap from "@assets/svgs/tech-stack/frontend/gsap.svg";
import framer from "@assets/svgs/tech-stack/design/framer-light.svg";
import react from "@assets/svgs/tech-stack/frontend/react.svg";
import nextjs from "@assets/svgs/tech-stack/frontend/nextdotjs.svg";
import typescript from "@assets/svgs/tech-stack/frontend/typescript.svg";
import javascript from "@assets/svgs/tech-stack/frontend/javascript.svg";
import tailwind from "@assets/svgs/tech-stack/frontend/tailwind-css.svg";
import reactnative from "@assets/svgs/tech-stack/mobile/reactnative.svg";
import expo from "@assets/svgs/tech-stack/mobile/expo-badge.svg";
import reactnavigation from "@assets/svgs/tech-stack/mobile/reactnavigation.svg";
import redux from "@assets/svgs/tech-stack/frontend/redux.svg";
import tanstack from "@assets/svgs/tech-stack/frontend/tanstack.svg";
import restApi from "@assets/svgs/tech-stack/api/rest-api-dark.svg";
import postman from "@assets/svgs/tech-stack/api/postman.svg";
import jest from "@assets/svgs/tech-stack/testing/jest.svg";
import playwright from "@assets/svgs/tech-stack/testing/playwright.svg";
import openai from "@assets/svgs/tech-stack/ai/chatgpt-dark.svg";
import claude from "@assets/svgs/tech-stack/ai/claude.svg";
import kiro from "@assets/svgs/tech-stack/ai/kiro.svg";
import aws from "@assets/svgs/tech-stack/devops/amazon-web-services-light.svg";
import nodejs from "@assets/svgs/tech-stack/backend/nodejs.svg";
import express from "@assets/svgs/tech-stack/backend/express.svg";
import mongodb from "@assets/svgs/tech-stack/database/mongodb.svg";
import mysql from "@assets/svgs/tech-stack/database/mysql-light.svg";
import git from "@assets/svgs/tech-stack/devops/git.svg";
import github from "@assets/svgs/tech-stack/devops/github-light.svg";

// Logos for the skills that have one; the rest show as tags only.
export const TOOL_ICONS = {
  Figma: figma,
  GSAP: gsap,
  "Framer Motion": framer,
  "React.js": react,
  "Next.js": nextjs,
  TypeScript: typescript,
  "JavaScript (ES6+)": javascript,
  "Tailwind CSS": tailwind,
  "React Native": reactnative,
  Expo: expo,
  "React Navigation": reactnavigation,
  "Redux Toolkit": redux,
  "TanStack Query": tanstack,
  "React Hooks": react,
  "REST APIs": restApi,
  Postman: postman,
  Jest: jest,
  Playwright: playwright,
  "OpenAI Codex": openai,
  Claude: claude,
  Kiro: kiro,
  "Amazon Q": aws,
  "Node.js": nodejs,
  "Express.js": express,
  MongoDB: mongodb,
  MySQL: mysql,
  Git: git,
  GitHub: github,
};

// Mirrors the resume's skills section, plus Design & Animation and Mobile.
export const TECH_CATEGORIES = [
  { no: "01", title: "Design & Animation", tools: ["Figma", "GSAP", "Framer Motion", "Responsive Design", "Accessibility"] },
  { no: "02", title: "Frontend Development", tools: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"] },
  { no: "03", title: "Mobile Development", tools: ["React Native", "Expo", "React Navigation", "TypeScript"] },
  { no: "04", title: "State Management", tools: ["Redux Toolkit", "TanStack Query", "React Hooks", "Context API"] },
  { no: "05", title: "API Integration", tools: ["REST APIs", "JSON", "API Integration", "Error Handling", "Authentication", "Postman"] },
  { no: "06", title: "Testing", tools: ["Jest", "React Testing Library", "Playwright", "Unit Testing", "Integration Testing"] },
  { no: "07", title: "AI-Assisted Development", tools: ["OpenAI Codex", "Claude", "Kiro", "Amazon Q"] },
  { no: "08", title: "Backend & Database", tools: ["Node.js", "Express.js", "MongoDB", "MySQL", "JWT", "TOTP", "RBAC"] },
  { no: "09", title: "Tools & Practices", tools: ["Git", "GitHub", "Pull Requests", "Code Reviews", "Postman", "Figma", "Agile/Scrum"] },
];

// Folders fan out up to four logos; more would overlap.
export const folderIcons = (tools) =>
  tools.filter((label) => TOOL_ICONS[label]).slice(0, 4).map((label) => ({ label, src: TOOL_ICONS[label] }));

for (const { title, tools } of TECH_CATEGORIES)
  console.assert(folderIcons(tools).length > 0, `No logo for ${title}`);
