"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
export default function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, autoToggle: true, lerp: 0.08, wheelMultiplier: 0.9 });
    return () => lenis.destroy();
  }, []);
  // Each route starts at the top, like a fresh page load.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
