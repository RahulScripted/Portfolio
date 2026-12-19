import Link from "next/link";
import { cn } from "@/lib/utils";
import SocialDots from "@/utilities/SocialDots";
import { NAV, isActive } from "../data/nav";
const ITEMS = [...NAV, { href: "/contact", label: "Contact" }];
export default function MobileMenu({ pathname }: { pathname: string }) {
  return (
    <nav id="mobile-menu" aria-label="Mobile" className="border-b border-ca-ink/10 bg-ca-surface px-4 pb-5 pt-2 xl:hidden">
      {ITEMS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(pathname, href) ? "page" : undefined}
          className={cn("ca-mono block px-3 py-3 text-sm font-bold uppercase tracking-[0.14em]", isActive(pathname, href) && "bg-ca-yellow")}
        >
          {label}
        </Link>
      ))}
      <div className="mt-4 px-3">
        <SocialDots size="h-10 w-10" />
      </div>
    </nav>
  );
}
