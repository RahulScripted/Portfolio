"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { caseStudies } from "@/lib/caseStudies";
import { TileTransition, type TileTransitionHandle } from "@/components/ui/tile-transition";

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/case-studies": "Case Studies",
  "/playground": "Playground",
  "/contact": "Contact",
  "/book-call": "Book a Call",
  "/privacy": "Privacy",
  "/terms": "Terms",
};

function getRouteLabel(href: string) {
  const path = href.split("?")[0].split("#")[0] || "/";
  if (ROUTE_LABELS[path]) return ROUTE_LABELS[path];
  if (path.startsWith("/case-studies/")) {
    const id = path.replace("/case-studies/", "").replace(/\/$/, "");
    const study = caseStudies.find((c) => c.id === id);
    return study ? study.title : "Case Study";
  }
  return "";
}

export function LightsaberLoader({
  label = "Loading page",
  scale = 1,
}: {
  label?: string;
  scale?: number;
}) {
  return (
    <div
      className="uiverse-ls-loader"
      role="status"
      aria-label={label}
      style={scale !== 1 ? { transform: `scale(${scale})`, transformOrigin: "center" } : undefined}
    >
      <div className="uiverse-ls-particles uiverse-ls-part-1" />
      <div className="uiverse-ls-particles uiverse-ls-part-2" />
      <div className="uiverse-ls-particles uiverse-ls-part-3" />
      <div className="uiverse-ls-particles uiverse-ls-part-4" />
      <div className="uiverse-ls-particles uiverse-ls-part-5" />
      <div className="uiverse-ls-saber uiverse-ls-left uiverse-ls-green" />
      <div className="uiverse-ls-saber uiverse-ls-right uiverse-ls-red" />
    </div>
  );
}

export function triggerPageTransition(
  href: string,
  options?: { x?: number; y?: number; label?: string },
) {
  window.dispatchEvent(
    new CustomEvent("rg:page-transition", { detail: { href, ...options } }),
  );
}

export default function PageTransitionLoader() {
  const tilesRef = useRef<TileTransitionHandle>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const runTransition = (
      dest: string,
      options: { x?: number; y?: number; label?: string } = {},
    ) => {
      tilesRef.current?.run(
        () => {
          router.push(dest);
        },
        {
          x: options.x,
          y: options.y,
          label: options.label ?? getRouteLabel(dest),
          holdMs: 1800,
        },
      );
    };

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<{ href: string; x?: number; y?: number; label?: string }>).detail;
      if (!detail?.href) return;
      runTransition(detail.href, detail);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.hasAttribute("download") || anchor.target === "_blank") return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathname && !url.search) return;

      e.preventDefault();
      const dest = `${url.pathname}${url.search}${url.hash}`;
      runTransition(dest, {
        x: e.clientX,
        y: e.clientY,
        label: getRouteLabel(url.pathname),
      });
    };

    window.addEventListener("rg:page-transition", onCustom);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("rg:page-transition", onCustom);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname, router]);

  return (
    <TileTransition
      ref={tilesRef}
      tiles={12}
      duration={340}
      color="#151515"
      overlay={<LightsaberLoader scale={2.4} />}
    />
  );
}
