import type { Metadata } from "next";
import { caseStudies } from "@/lib/caseStudies";
export const DEFAULT_TITLE = "Rahul Goswami — Software Engineer | React, TypeScript, React Native";
export const DEFAULT_DESC =
  "Rahul Goswami is a Software Engineer in Mumbai building production fintech interfaces with React, TypeScript and React Native for 25K+ customers.";
const STATIC: Record<string, { title: string; description: string }> = {
  "/": { title: DEFAULT_TITLE, description: DEFAULT_DESC },
  "/about": { title: "About — Rahul Goswami", description: "Rahul Goswami is a Software Engineer at Mintifi, building React and React Native fintech products for 25K+ customers." },
  "/case-studies": { title: "Case Studies — Rahul Goswami", description: "Engineering case studies from Rahul Goswami: the question, the decisions, the build and the results behind production fintech work." },
  "/playground": { title: "Playground — Rahul Goswami", description: "A pinboard of side experiments and things made just for fun by Rahul Goswami, plus live coding stats." },
  "/contact": { title: "Contact — Rahul Goswami", description: "Got a role, a project or just want to build full-stack products? Send Rahul Goswami a message." },
  "/book-call": { title: "Book a call — Rahul Goswami", description: "Book a 30-minute intro call with Rahul Goswami, Software Engineer." },
  "/privacy": { title: "Privacy Policy — Rahul Goswami", description: "How this portfolio handles the limited information you share through its forms." },
  "/terms": { title: "Terms of Use — Rahul Goswami", description: "Terms for using Rahul Goswami's portfolio website." },
};
export function metaFor(pathname: string) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (STATIC[clean]) return { ...STATIC[clean], path: clean };
  const study = caseStudies.find((c) => clean === `/case-studies/${c.id}`);
  if (study) return { title: `${study.title} — Rahul Goswami`, description: study.description, path: clean };
  return { title: DEFAULT_TITLE, description: DEFAULT_DESC, path: clean };
}
export function pageMeta(pathname: string): Metadata {
  const { title, description, path } = metaFor(pathname);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
  };
}
