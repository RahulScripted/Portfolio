import type { CareerEntry } from "@/types/content";
export const careerEntries: CareerEntry[] = [
  {
    dateRange: "June 2025 – Present",
    role: "Software Engineer (Frontend)",
    company: "Mintifi",
    companyUrl: "https://mintifi.com/",
    location: "Mumbai, India",
    type: "Full-time",
    description:
      "Owning frontend architecture and product delivery across React, Next.js, and React Native platforms serving 25K+ fintech customers.",
    contributions: [
      "Built responsive, accessible fintech interfaces used by 25K+ customers, collaborating across product, design, backend, and finance.",
      "Improved dashboard performance by about 30% with React rendering optimization, code splitting, and lazy loading; Lighthouse Performance rose from 70 to 91, with Best Practices and SEO at 100.",
      "Built a React Native app with Expo and React Navigation from scratch, delivering onboarding, loan, and repayment flows for its March 2026 iOS and Android launch.",
      "Created four configurable loan-offer modules and integrated Paytm and PayU repayments across web and mobile.",
      "Modernized a React 15 transaction portal with Next.js and TypeScript, adding reusable UI states, QR invoice scanning, TOTP, and RBAC. Contributed to VAPT remediation and reduced manual data-entry errors by about 40%.",
    ],
    stack: ["React", "Next.js", "TypeScript", "React Native", "Expo", "React Navigation", "Redux Toolkit", "TanStack Query", "Jest", "Playwright"],
  },
];
