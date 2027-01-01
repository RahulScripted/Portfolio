import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { ORIGIN } from "@/lib/site";

const STATIC: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/case-studies", changeFrequency: "monthly", priority: 0.9 },
  { path: "/playground", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/book-call", changeFrequency: "yearly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...STATIC.map(({ path, changeFrequency, priority }) => ({
      url: `${ORIGIN}${path}`,
      lastModified,
      changeFrequency,
      priority,
    })),
    ...caseStudies.map((c) => ({
      url: `${ORIGIN}/case-studies/${c.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
