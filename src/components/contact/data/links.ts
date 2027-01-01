import { contact } from "@/lib/site";
import { IconGithub, IconLinkedin, IconMail } from "@/utilities/Icons";
export const LINKS = [
  { href: contact.linkedin, label: "LinkedIn", Icon: IconLinkedin },
  { href: contact.github, label: "GitHub", Icon: IconGithub },
  { href: `mailto:${contact.email}`, label: "Email", Icon: IconMail },
];
