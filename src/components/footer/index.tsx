import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { LuChevronRight, LuX } from "react-icons/lu";
import { contact } from "@/types/contact";
import { navLinks } from "@/types/shared";
import ScrollLink from "@components/scroll-link";
import { RollText } from "./RollText";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "2bfd616f-a72b-43ee-aa32-ff8f1b5f2f2f";
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const WORD = "RAHUL GOSWAMI";

type FooterLink = { label: string; section?: string; to?: string };
const sections: FooterLink[] = navLinks.map(({ label, href }) => ({ label, section: href.slice(1) }));
const COLUMNS: { title: string; links: FooterLink[] }[] = [
  { title: "Sections", links: sections.slice(0, 4) },
  { title: "Explore", links: [...sections.slice(4), { label: "Book a Call", to: "/book-call" }] },
  { title: "Legal", links: [{ label: "Privacy Policy", to: "/privacy" }, { label: "Terms & Conditions", to: "/terms" }] },
];

function BrandIcon({ d, ...props }: ComponentProps<"svg"> & { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d={d} />
    </svg>
  );
}
const SOCIALS = [
  {
    name: "GitHub",
    href: contact.github,
    color: "var(--foreground)",
    d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    name: "LinkedIn",
    href: contact.linkedin,
    color: "#0A66C2",
    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

function useSubscribe() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const onChange = (value: string) => {
    setEmail(value);
    setError(null);
    setFeedback(null);
  };
  const submit = async () => {
    if (sending) return;
    const value = email.trim();
    if (!EMAIL.test(value)) return setError("Please enter a valid email address.");
    setSending(true);
    try {
      const data = new FormData();
      data.append("access_key", ACCESS_KEY);
      data.append("subject", "Portfolio updates subscription");
      data.append("email", value);
      data.append("message", `Please keep ${value} posted on new work.`);
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!((await res.json()) as { success?: boolean }).success) throw new Error("rejected");
      setEmail("");
      setFeedback("Thanks for subscribing.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };
  return { email, error, feedback, onChange, clear: () => onChange(""), submit };
}

function BrandColumn() {
  const { email, error, feedback, onChange, clear, submit } = useSubscribe();
  return (
    <div className="flex w-full flex-col gap-6">
      <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
        <img src="/favicon.svg" alt="" width={28} height={28} className="h-7 w-auto" />
        RAHUL GOSWAMI
      </Link>
      <p className="text-sm leading-6 text-muted-foreground">
        Frontend engineer in Mumbai building production fintech products with React, Next.js and React Native. Get an
        email when I ship something new. No spam.
      </p>
      <form
        className="flex items-end gap-3"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="subscribe-field">
          <input
            id="footer-email"
            type="text"
            inputMode="email"
            value={email}
            onChange={(e) => onChange(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={error ? true : undefined}
            aria-describedby="footer-email-status"
            className="subscribe-field__input subscribe-field__input--has-clear"
          />
          <label htmlFor="footer-email" className="subscribe-field__label">
            Email address
          </label>
          {email && (
            <button type="button" aria-label="Clear email" onClick={clear} className="subscribe-field__clear">
              <LuX className="size-3.5" />
            </button>
          )}
          <p
            id="footer-email-status"
            aria-live="polite"
            className={`subscribe-field__status ${error ? "subscribe-field__status--error" : "subscribe-field__status--ok"}`}
          >
            {error ?? feedback ?? ""}
          </p>
        </div>
        <button
          type="submit"
          aria-label="Subscribe for updates"
          className="group/roll inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95"
        >
          <RollText>
            <LuChevronRight className="size-4" />
          </RollText>
        </button>
      </form>
    </div>
  );
}

const linkClass = "group/roll text-sm text-muted-foreground transition-colors hover:text-foreground";

function FooterNav() {
  return (
    <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
      {COLUMNS.map((column) => (
        <div key={column.title} className="min-w-0">
          <h2 className="text-sm font-medium">{column.title}</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {column.links.map((link) => (
              <li key={link.label}>
                {link.section ? (
                  <ScrollLink to={link.section} className={linkClass}>
                    <RollText>{link.label}</RollText>
                  </ScrollLink>
                ) : (
                  <Link to={link.to!} className={linkClass}>
                    <RollText>{link.label}</RollText>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function FooterBottom() {
  return (
    <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border py-8 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:gap-6">
        <span>© {new Date().getFullYear()} Rahul Goswami. All rights reserved.</span>
        <Link to="/book-call" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
          <span aria-hidden className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-full rounded-full bg-emerald-500" />
          </span>
          {contact.availability}
        </Link>
      </div>
      <div className="flex items-center gap-1 lg:gap-2">
        {SOCIALS.map(({ name, href, color, d }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            style={{ "--brand": color } as CSSProperties}
            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-[var(--brand)] lg:size-12"
          >
            <BrandIcon d={d} className="size-4 lg:size-6" />
          </a>
        ))}
      </div>
    </div>
  );
}

// Big faded name under the footer, sized to the real glyph box so it sits flush.
function Watermark() {
  const textRef = useRef<SVGTextElement | null>(null);
  const gradient = `watermark-${useId().replace(/:/g, "")}`;
  const [box, setBox] = useState({ left: 0, width: 900, ascent: 72 });
  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    let alive = true;
    const measure = () => {
      const ctx = document.createElement("canvas").getContext("2d");
      if (!alive || !ctx) return;
      const style = getComputedStyle(el);
      ctx.font = `${style.fontWeight} 100px ${style.fontFamily}`;
      ctx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      const m = ctx.measureText(WORD);
      setBox({ left: -m.actualBoundingBoxLeft, width: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, ascent: m.actualBoundingBoxAscent });
    };
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      alive = false;
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none w-full select-none px-2.5">
      <svg
        className="block h-auto w-full text-foreground"
        viewBox={`${box.left} ${-box.ascent} ${box.width} ${box.ascent * 0.88}`}
        preserveAspectRatio="xMidYMin meet"
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.15" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <text ref={textRef} x="0" y="0" fontSize={100} fill={`url(#${gradient})`} className="font-semibold tracking-tighter">
          {WORD}
        </text>
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="navoryn-theme footer-surface relative overflow-hidden border-t border-border">
      <div className="w-full px-5 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          <BrandColumn />
          <FooterNav />
        </div>
        <FooterBottom />
      </div>
      <Watermark />
    </footer>
  );
}
