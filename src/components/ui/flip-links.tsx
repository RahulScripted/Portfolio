"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type FlipTextProps = {
  children: string;
  className?: string;
  stepMs?: number;
};

export function FlipText({ children, className, stepMs = 25 }: FlipTextProps) {
  const letters = children.split("");
  return (
    <span className={cn("relative inline-block overflow-hidden whitespace-nowrap align-middle leading-[1.15]", className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="flex">
        {letters.map((letter, i) => (
          <span
            key={`a-${i}`}
            className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-[110%]"
            style={{ transitionDelay: `${i * stepMs}ms` }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="absolute inset-0 flex">
        {letters.map((letter, i) => (
          <span
            key={`b-${i}`}
            className="inline-block translate-y-[110%] transition-transform duration-300 ease-in-out group-hover:translate-y-0"
            style={{ transitionDelay: `${i * stepMs}ms` }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}

type FlipLinkProps = {
  href: string;
  children: string;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  ariaCurrent?: "page" | undefined;
};

export function FlipLink({
  href,
  children,
  className,
  external,
  onClick,
  ariaCurrent,
}: FlipLinkProps) {
  const classes = cn("group relative inline-block overflow-hidden whitespace-nowrap", className);

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={onClick}
        aria-current={ariaCurrent}
        className={classes}
      >
        <FlipText>{children}</FlipText>
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} aria-current={ariaCurrent} className={classes}>
      <FlipText>{children}</FlipText>
    </Link>
  );
}

export default FlipLink;
