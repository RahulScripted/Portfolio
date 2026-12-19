"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NAME } from "@/lib/site";
import { cn } from "@/lib/utils";
import { IconHeart } from "@/utilities/Icons";
import SocialDots from "@/utilities/SocialDots";
import Logo from "./components/Logo";
import MobileMenu from "./components/MobileMenu";
import { NAV, isActive } from "./data/nav";
export default function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  // Tie the open state to the path it was opened on, so navigating closes the menu.
  const open = openOn === pathname;
  return (
    <header className="sticky top-0 z-50 bg-ca-surface/95 backdrop-blur-sm">
      <div className="relative flex items-stretch justify-between border-b border-ca-ink/10 pl-4 pr-3 sm:pl-5">
        <div className="flex items-stretch gap-2">
          <Link href="/" aria-label={NAME} className="flex items-center pr-2">
            <Logo />
          </Link>
          <nav aria-label="Primary" className="hidden items-stretch xl:flex">
            {NAV.map(({ href, label, Icon }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "ca-mono relative isolate flex items-center px-5 text-[13px] font-bold uppercase tracking-[0.12em] text-ca-ink transition-colors duration-200",
                    !active && "hover:bg-ca-yellow-soft/60",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="primary-nav-active"
                      data-nav-indicator=""
                      aria-hidden="true"
                      initial={false}
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 z-0 bg-ca-yellow"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    {label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-3 py-2">
          <div className="hidden sm:block">
            <SocialDots />
          </div>
          {!pathname.startsWith("/contact") && (
            <Link
              href="/contact"
              className="ca-mono hidden items-center gap-2.5 border-2 border-ca-ink bg-ca-surface px-5 py-2 text-[13px] font-bold uppercase tracking-[0.12em] text-ca-ink transition-colors hover:bg-ca-yellow xl:flex"
            >
              <IconHeart className="h-[18px] w-[18px] shrink-0" />
              Contact
            </Link>
          )}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="flex h-11 w-11 items-center justify-center border-2 border-ca-ink bg-ca-surface xl:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5" aria-hidden="true">
              <path d={open ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </div>
      {open && <MobileMenu pathname={pathname} />}
    </header>
  );
}
