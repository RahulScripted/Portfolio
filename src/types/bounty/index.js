import jsSvg  from "@assets/svgs/tech-stack/frontend/javascript.svg";
import tsSvg  from "@assets/svgs/tech-stack/frontend/typescript.svg";
import cppSvg from "@assets/svgs/cplusplus.svg";
import cssSvg from "@assets/svgs/css3.svg";

export const RADAR_DATA = [
  { subject: "Frontend", value: 96 },
  { subject: "Backend",  value: 72 },
  { subject: "DSA",      value: 89 },
  { subject: "Mobile Development",   value: 90 },
  { subject: "System Design",   value: 65 },
  { subject: "UI/UX",    value: 95 },
];

export const RADAR_OVERALL = "SS";

export const LANG_ICONS = [
  { src: jsSvg,  alt: "JavaScript" },
  { src: tsSvg,  alt: "TypeScript" },
  { src: cppSvg, alt: "C++" },
  { src: cssSvg, alt: "CSS" },
];

export const RANKS = [
  { label: "SSS", min: 95, color: "#8B0000" },
  { label: "SS+", min: 88, color: "#A6382C" },
  { label: "SS",  min: 80, color: "#C4922A" },
  { label: "S",   min: 70, color: "#6B8F5E" },
  { label: "A",   min: 55, color: "#1968d5" },
  { label: "B",   min: 0,  color: "#6B6459" },
];
