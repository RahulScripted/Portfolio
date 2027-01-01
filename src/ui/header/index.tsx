"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAME } from "@/lib/site";
import { cn } from "@/lib/utils";
import { IconHeart } from "@/utilities/Icons";
import SocialDots from "@/utilities/SocialDots";
import BlindPullToggle from "@/components/ui/blind-pull-toggle";
import { FlipText } from "@/components/ui/flip-links";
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
                    "ca-mono group relative isolate flex items-center px-5 text-[13px] font-bold uppercase tracking-[0.12em] text-ca-ink transition-colors duration-200",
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
                  <span
                    className={cn(
                      "relative z-10 flex items-center gap-2.5",
                      active && "!text-[#0e0e11]",
                    )}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    <FlipText>{label}</FlipText>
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
          <BlindPullToggle />
          {!pathname.startsWith("/contact") && (
            <Link
              href="/contact"
              className="ca-mono group hidden items-center gap-2.5 border-2 border-ca-ink bg-ca-surface px-5 py-2 text-[13px] font-bold uppercase tracking-[0.12em] text-ca-ink transition-colors hover:bg-ca-yellow hover:!text-[#0e0e11] xl:flex"
            >
              <IconHeart className="h-[18px] w-[18px] shrink-0" />
              <FlipText>Contact</FlipText>
            </Link>
          )}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="relative z-[103] flex h-11 w-11 items-center justify-center border-2 border-ca-ink bg-ca-surface text-ca-ink xl:hidden"
          >
            <svg
              strokeWidth={2}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 32 32"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={cn("h-6 w-6 transition-transform duration-500 ease-out", open && "-rotate-45")}
            >
              <path
                className={cn(
                  "transition-all duration-500 ease-out",
                  open
                    ? "[stroke-dasharray:20_300] [stroke-dashoffset:-32.42px]"
                    : "[stroke-dasharray:12_63]",
                )}
                d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
              />
              <path d="M7 16 27 16" />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && <MobileMenu pathname={pathname} onClose={() => setOpenOn(null)} />}
      </AnimatePresence>
    </header>
  );
}
