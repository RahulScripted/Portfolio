import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { ORIGIN } from "@/lib/site";
const PATHS = ["/", "/about", "/case-studies", "/playground", "/contact", "/book-call", "/privacy", "/terms"];
export default function sitemap(): MetadataRoute.Sitemap {
  return [...PATHS, ...caseStudies.map((c) => `/case-studies/${c.id}`)].map((p) => ({ url: `${ORIGIN}${p}` }));
}
