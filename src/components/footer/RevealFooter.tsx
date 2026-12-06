import { lazy, Suspense, useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Footer = lazy(() => import("./index"));

// Navoryn's reveal: the page slides up off a fixed footer. Falls back to a normal footer on
// small screens or when the footer is taller than the viewport.
export default function RevealFooter({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const main = mainRef.current;
    const content = contentRef.current;
    const footer = footerRef.current;
    if (!root || !main || !content || !footer) return;
    let footerHeight = 0;
    const clearInline = () => {
      root.style.height = "";
      main.style.top = "";
      footer.style.bottom = "";
    };
    const onScroll = () => {
      if (root.classList.contains("footer-parallax-root--static")) return;
      const scroll = window.scrollY;
      main.style.top = `-${scroll}px`;
      const revealPoint = content.offsetHeight - window.innerHeight;
      footer.style.bottom = scroll >= revealPoint ? "0px" : `-${footerHeight}px`;
    };
    const layout = () => {
      footerHeight = footer.offsetHeight;
      const canReveal = window.innerWidth >= 768 && footerHeight > 0 && footerHeight < window.innerHeight;
      if (!canReveal) {
        root.classList.add("footer-parallax-root--static");
        clearInline();
        return;
      }
      root.classList.remove("footer-parallax-root--static");
      root.style.height = `${content.offsetHeight + footerHeight}px`;
      onScroll();
    };
    const onRefreshInit = () => {
      main.style.transition = "none";
      main.style.top = "0px";
    };
    const onRefresh = () => {
      onScroll();
      void main.offsetHeight;
      main.style.transition = "";
    };
    layout();
    ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const resizeObs = new ResizeObserver(layout);
    resizeObs.observe(content);
    resizeObs.observe(footer);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    return () => {
      resizeObs.disconnect();
      ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
    };
  }, []);

  return (
    <div ref={rootRef} className="footer-parallax-root footer-parallax-root--static">
      <div ref={mainRef} className="footer-parallax-main">
        <div ref={contentRef} className="footer-parallax-content">
          {children}
        </div>
      </div>
      <div ref={footerRef} className="footer-parallax-footer">
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}
