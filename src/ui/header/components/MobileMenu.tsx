"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import SocialDots from "@/utilities/SocialDots";
import { NAV, isActive } from "../data/nav";

const ITEMS = [...NAV, { href: "/contact", label: "Contact" }];

const menuSlide = {
  initial: { x: "calc(100% + 100px)" },
  enter: { x: "0", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } },
  exit: {
    x: "calc(100% + 100px)",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
  },
};

function NavItem({
  label,
  href,
  index,
  active,
  onClose,
}: {
  label: string;
  href: string;
  index: number;
  active: boolean;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial="initial"
      whileHover="whileHover"
      className="group relative flex items-center justify-between border-b border-ca-ink/25 py-4 uppercase"
    >
      <Link
        href={href}
        onClick={onClose}
        aria-current={active ? "page" : undefined}
        className="block w-full"
      >
        <div className="relative flex items-start">
          <span className="mr-2 ca-display text-2xl font-thin text-ca-gray">
            {index}.
          </span>
          <motion.span
            variants={{ initial: { x: 0 }, whileHover: { x: -12 } }}
            transition={{ type: "spring", staggerChildren: 0.06, delayChildren: 0.2 }}
            className={cn(
              "ca-display relative z-10 block text-3xl font-bold tracking-[-0.01em] text-ca-ink",
              active && "underline decoration-ca-yellow decoration-4 underline-offset-4",
            )}
          >
            {label.split("").map((letter, i) => (
              <motion.span
                key={i}
                variants={{ initial: { x: 0 }, whileHover: { x: 12 } }}
                transition={{ type: "spring" }}
                className="inline-block"
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </motion.span>
        </div>
      </Link>
    </motion.div>
  );
}

function Curve() {
  const [height, setHeight] = useState(
    typeof window !== "undefined" ? window.innerHeight : 800,
  );

  useEffect(() => {
    const onResize = () => setHeight(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const initialPath = `M100 0 L200 0 L200 ${height} L100 ${height} Q-100 ${height / 2} 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${height} L100 ${height} Q100 ${height / 2} 100 0`;

  const curve = {
    initial: { d: initialPath },
    enter: { d: targetPath, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] as const } },
    exit: { d: initialPath, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } },
  };

  return (
    <svg
      className="pointer-events-none absolute -left-[99px] top-0 h-full w-[100px] stroke-none"
      style={{ fill: "var(--ca-surface)" }}
      aria-hidden="true"
    >
      <motion.path variants={curve} />
    </svg>
  );
}

export default function MobileMenu({
  pathname,
  onClose,
}: {
  pathname: string;
  onClose: () => void;
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-[101] bg-ca-ink/35 backdrop-blur-[2px] xl:hidden"
        aria-hidden="true"
      />
      <motion.div
        id="mobile-menu"
        variants={menuSlide}
        initial="initial"
        animate="enter"
        exit="exit"
        className="fixed right-0 top-0 z-[102] h-[100dvh] w-screen max-w-sm bg-ca-surface text-ca-ink xl:hidden"
      >
        <div
          data-lenis-prevent
          className="flex h-full flex-col justify-between gap-8 overflow-y-auto overscroll-contain pt-20"
        >
          <div className="flex flex-col px-9">
            <div className="ca-mono mb-2 border-b border-ca-ink/25 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ca-gray">
              Navigation
            </div>
            <nav aria-label="Mobile">
              {ITEMS.map(({ href, label }, i) => (
                <NavItem
                  key={href}
                  label={label}
                  href={href}
                  index={i + 1}
                  active={isActive(pathname, href)}
                  onClose={onClose}
                />
              ))}
            </nav>
          </div>

          <div className="space-y-6 px-9 pb-8">
            <div className="flex justify-center">
              <SocialDots size="h-10 w-10" />
            </div>
            <Link
              href="/book-call"
              onClick={onClose}
              className="ca-mono flex w-full items-center justify-center gap-2 border-2 border-ca-ink bg-ca-ink px-6 py-3 text-[13px] font-bold uppercase tracking-[0.1em] text-ca-surface transition-colors hover:bg-transparent hover:text-ca-ink"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
        <Curve />
      </motion.div>
    </>
  );
}
