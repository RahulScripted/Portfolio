import type { StaticImageData } from "next/image";
export type Contact = {
  email: string;
  github: string;
  linkedin: string;
  location: string;
  timezone: string;
  availability: string;
};
export type CareerEntry = {
  dateRange: string;
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  type: string;
  description: string;
  contributions: string[];
  stack: string[];
};
export type EducationEntry = {
  dateRange: string;
  degree: string;
  institution: string;
  institutionUrl: string;
  location: string;
  description: string;
  highlights: string[];
};
type Titled = { title: string; description: string };
export type CaseStudy = {
  id: string;
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  question: string;
  description: string;
  role: string;
  stack: string[];
  timeline: string;
  tags: string[];
  image?: StaticImageData;
  sections: {
    question: Titled;
    investigate: Titled & { findings: Titled[] };
    decide: Titled & { options: { title: string; status: "rejected" | "selected"; reason: string }[] };
    build: Titled & { architecture: string[]; engineeringDecisions: { question: string; answer: string }[] };
    result: Titled & { outcomes: string[]; metrics: { value: string; label: string }[] };
    learn: Titled;
  };
};
