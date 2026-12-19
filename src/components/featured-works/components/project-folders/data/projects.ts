import type { StaticImageData } from "next/image";
import imagify from "@/asset/projects/imagify.webp";
import sortlab from "@/asset/projects/sortlab.webp";

export type FeaturedProject = {
  id: string;
  shortTitle: string;
  category: string;
  description: string;
  href: string;
  external?: boolean;
  image?: StaticImageData;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "imagify",
    shortTitle: "Imagify",
    category: "AI Creativity",
    description: "An AI-powered creative platform for turning ideas into artwork with an approachable image-generation toolkit.",
    href: "/case-studies/ai-powered-saas",
    image: imagify,
  },
  {
    id: "sortlab",
    shortTitle: "SortLab",
    category: "Algorithm Visualizer",
    description: "An interactive sorting visualizer with animated algorithms, adjustable controls, and step-by-step code examples.",
    href: "https://visualize-sort-lab.vercel.app/",
    external: true,
    image: sortlab,
  },
  {
    id: "hearthly",
    shortTitle: "Hearthly",
    category: "AI Home Assistant",
    description: "An AI home assistant that spots problems early and books trusted local professionals to fix them.",
    href: "https://hearthly-phi.vercel.app/",
    external: true,
  },
  {
    id: "kinara-leher",
    shortTitle: "Kinara & Leher",
    category: "Boutique Hotel",
    description: "A heritage hotel in Colaba with nine sea-facing rooms and live sea, tide, and weather conditions.",
    href: "https://kinara-lehar.vercel.app/",
    external: true,
  },
];
