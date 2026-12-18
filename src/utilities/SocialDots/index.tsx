import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";
import { IconGithub, IconLinkedin, IconMail } from "@/utilities/Icons";
const SOCIALS = [
  { label: "LinkedIn", href: contact.linkedin, color: "var(--ca-yellow)", Icon: IconLinkedin },
  { label: "GitHub", href: contact.github, color: "var(--ca-pink)", Icon: IconGithub },
  { label: "Email", href: `mailto:${contact.email}`, color: "var(--ca-green)", Icon: IconMail },
];
export default function SocialDots({ size = "h-9 w-9" }: { size?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      {SOCIALS.map(({ label, href, color, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={label}
          style={{ backgroundColor: color }}
          className={cn("flex items-center justify-center rounded-full border-2 border-white text-ca-ink shadow-[1.5px_1.5px_0_rgba(25,21,16,0.25)] transition-transform duration-200 hover:-translate-y-0.5", size)}
        >
          <Icon className="h-[18px] w-[18px]" />
        </a>
      ))}
    </div>
  );
}
