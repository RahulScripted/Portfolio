import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { contact } from "@/types/contact";
import { navLinks } from "@/types/shared";
import { scrollToSection } from "@components/scroll-link";
import MarkerWordmarkFooter, { type MarkerColumn } from "@/components/ui/marker-wordmark-footer";
import { SocialPreviewDock, type SocialProfile } from "@/components/ui/social-preview-dock";
import avatar from "@assets/webps/avatar.webp";

const COLUMNS: MarkerColumn[] = [
  { title: "Sections", links: navLinks.map(({ label, href }) => ({ label, href })) },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: contact.github },
      { label: "LinkedIn", href: contact.linkedin },
      { label: "LeetCode", href: "https://leetcode.com/u/RahulScripted/" },
      { label: "CodeChef", href: "https://www.codechef.com/users/explosion_king" },
    ],
  },
  {
    title: "Pages",
    links: [
      { label: "Book a Call", href: "/book-call" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

// Module-level so the dock's memo sees a stable object.
const PROFILE: SocialProfile = {
  username: "RahulScripted",
  name: "Rahul Goswami",
  avatar,
  headline: "Frontend Engineer at Mintifi",
  location: contact.location,
  links: { github: contact.github, linkedin: contact.linkedin },
};

export default function Footer() {
  const navigate = useNavigate();
  // The wordmark footer renders plain <a>s: route "#section" through the section scroller and
  // "/page" through the router, so neither does a native jump or a full page reload.
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const href = (e.target as HTMLElement).closest("a.mwf-link")?.getAttribute("href");
    if (!href || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToSection(href.slice(1));
    } else if (href.startsWith("/")) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <div onClick={onClick}>
      <MarkerWordmarkFooter
        columns={COLUMNS}
        email={contact.email}
        owner="Rahul Goswami"
        availability={contact.availability}
        // Under the viewport height, so the reveal-on-scroll still has room to slide.
        height="min(100svh, 760px)"
        // Clears the fixed nav, which floats over the top of the footer once it is revealed.
        style={{ paddingTop: "88px" }}
        aside={<SocialPreviewDock profile={PROFILE} />}
      />
    </div>
  );
}
