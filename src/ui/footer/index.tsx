import Link from "next/link";
import { NAME, ROLE } from "@/lib/site";
import SocialDots from "@/utilities/SocialDots";
import { FOOTER_NAV, LEGAL_LINKS } from "./data/links";
export default function Footer() {
  return (
    <footer className="ca-grid relative">
      <div className="px-4 pb-10 pt-16 sm:px-8 lg:px-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="ca-display text-6xl leading-none tracking-tight sm:text-8xl">{NAME}</p>
            <p className="ca-mono mt-4 inline-flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.2em]">
              <span className="h-3 w-3 rounded-full bg-ca-blue" />
              {ROLE}
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap gap-1">
              {FOOTER_NAV.map(({ href, label }) => (
                <Link key={href} href={href} className="ca-mono px-3.5 py-2 text-sm font-bold uppercase tracking-widest transition-colors hover:bg-ca-blue hover:text-white">
                  {label}
                </Link>
              ))}
            </nav>
            <SocialDots size="h-11 w-11" />
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 text-sm text-ca-ink/70 sm:flex-row">
          <span>© {new Date().getFullYear()} {NAME}</span>
          <span className="ca-mono flex items-center gap-4 text-xs uppercase tracking-wider">
            {LEGAL_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="hover:underline">{label}</Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
