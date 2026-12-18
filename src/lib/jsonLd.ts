import { PHOTOS } from "@/lib/photos";
import { ORIGIN, contact } from "@/lib/site";
export const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rahul Goswami",
    url: ORIGIN,
    image: `${ORIGIN}${PHOTOS.portrait.src.src}`,
    sameAs: [contact.github, contact.linkedin],
    jobTitle: "Software Engineer",
    worksFor: { "@type": "Organization", name: "Mintifi", url: "https://mintifi.com" },
    alumniOf: { "@type": "EducationalOrganization", name: "Bankura Unnayani Institute of Engineering" },
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
    email: contact.email,
    knowsAbout: ["Frontend Development", "React.js", "Next.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit", "TanStack Query", "Jest", "Playwright", "Node.js", "Express.js", "MongoDB", "MySQL", "GSAP", "Framer Motion", "Accessibility", "Fintech"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Rahul Goswami Portfolio",
    url: ORIGIN,
    description: "Software Engineer portfolio showcasing production fintech products, React applications, and full-stack projects.",
    author: { "@type": "Person", name: "Rahul Goswami" },
  },
];
