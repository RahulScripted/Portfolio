import type { StaticImageData } from "next/image";
import type { LangIcon, RadarPoint, Rank } from "../types";
import jsSvg from "@/asset/svgs/tech-stack/frontend/javascript.svg";
import tsSvg from "@/asset/svgs/tech-stack/frontend/typescript.svg";
import cppSvg from "@/asset/svgs/cplusplus.svg";
import cssSvg from "@/asset/svgs/css3.svg";

export const RADAR_DATA: RadarPoint[] = [
  { subject: "Frontend", value: 96 },
  { subject: "Backend",  value: 72 },
  { subject: "DSA",      value: 89 },
  { subject: "Mobile Development",   value: 90 },
  { subject: "System Design",   value: 65 },
  { subject: "UI/UX",    value: 95 },
];

export const RADAR_OVERALL = "SS";

export const LANG_ICONS: LangIcon[] = [
  { src: jsSvg as StaticImageData,  alt: "JavaScript" },
  { src: tsSvg as StaticImageData,  alt: "TypeScript" },
  { src: cppSvg as StaticImageData, alt: "C++" },
  { src: cssSvg as StaticImageData, alt: "CSS" },
];

export const RANKS: Rank[] = [
  { label: "SSS", min: 95, color: "#FF4D8D" },
  { label: "SS+", min: 88, color: "#FF6A35" },
  { label: "SS",  min: 80, color: "#F7C948" },
  { label: "S",   min: 70, color: "#16B06A" },
  { label: "A",   min: 55, color: "#2B57D6" },
  { label: "B",   min: 0,  color: "#857B69" },
];

export const SKILLS = [
  { label: "React / Next.js",  pct: 97 },
  { label: "TypeScript",       pct: 91 },
  { label: "Node / Express",   pct: 72 },
  { label: "Tailwind CSS",     pct: 95 },
  { label: "MongoDB",          pct: 70 },
  { label: "React Native",     pct: 92 },
];

export const DONUT_COLORS = { Easy: "#16B06A", Medium: "#F7C948", Hard: "#FF4D8D" } as const;
