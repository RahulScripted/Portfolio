import type { StaticImageData } from "next/image";
import imagify from "@/asset/webps/projects/Project-1.webp";
import hearthly from "@/asset/webps/projects/Project-2.webp";
import kinaraLehar from "@/asset/webps/projects/Project-3.webp";
import krikbuzz from "@/asset/webps/projects/Project-4.webp";

export type FeaturedProject = {
  id: string;
  shortTitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  href: string;
  external?: boolean;
  image?: StaticImageData;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "imagify",
    shortTitle: "Imagify",
    category: "Full-Stack | AI SaaS",
    description:
      "A full-stack AI creative SaaS platform that turns text prompts into artwork with an approachable image-generation workflow, credit-based usage, and built-in payments.",
    highlights: [
      "JWT authentication with role-based access control and protected REST API routes",
      "End-to-end Razorpay payment flow tied to backend-managed user credits in MongoDB",
      "Responsive, animated React frontend built for fast prompt-to-image iteration",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "RBAC", "Razorpay"],
    href: "/case-studies/ai-powered-saas",
    image: imagify,
  },
  {
    id: "krikbuzz",
    shortTitle: "Krikbuzz",
    category: "Full-Stack | Real-Time",
    description:
      "A full-stack real-time cricket match centre delivering ball-by-ball updates, AI commentary, match predictions, and live fan chat — built to keep every over fast and engaging.",
    highlights: [
      "Real-time WebSocket scores with current run rate, projected totals, and over trackers",
      "Detailed scorecards and interactive match graphs for momentum shifts",
      "AI-powered commentary, match predictions, and integrated live fan chat",
    ],
    stack: ["React.js", "Node.js", "Express.js", "WebSockets", "REST APIs", "AI Commentary"],
    href: "https://krikbuzz-client.onrender.com/",
    external: true,
    image: krikbuzz,
  },
  {
    id: "hearthly",
    shortTitle: "Hearthly",
    category: "AI Home Assistant",
    description:
      "An AI-powered home assistant that quietly monitors household systems, catches small issues before they turn expensive, and connects homeowners with trusted local pros.",
    highlights: [
      "Proactive alerts for filter swaps, slow leaks, and routine health checks",
      "One-tap booking flow with vetted local service professionals",
      "Energy insights highlighting off-peak charging and monthly savings",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://hearthly-phi.vercel.app/",
    external: true,
    image: hearthly,
  },
  {
    id: "kinara-leher",
    shortTitle: "Kinara & Lehar",
    category: "Boutique Hotel",
    description:
      "An editorial web experience for a nine-room heritage boutique hotel on the Colaba sea face, blending atmospheric storytelling with live coastal conditions and booking.",
    highlights: [
      "Live sea, tide, time-of-day, and weather conditions woven into the UI",
      "Streamlined room availability checker with dates and guest selection",
      "Curated editorial sections for rooms, daily rhythm, experiences, and FAQs",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Motion"],
    href: "https://kinara-lehar.vercel.app/",
    external: true,
    image: kinaraLehar,
  },
];
