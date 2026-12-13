import { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./index.css";

import Loader from "@components/loader";
import Nav from "@components/nav";
import Hero from "@components/hero";
import CurvedLoop from "@components/curved-loop";
import ParallaxScroll from "@/components/ui/parallax-scrolling";
import RevealFooter from "@components/footer/RevealFooter";

const Projects = lazy(() => import("@components/projects"));
const Technology = lazy(() => import("@components/technology/index.tsx"));
const Career = lazy(() => import("@components/career"));
const Education = lazy(() => import("@components/education"));
const Bounty = lazy(() => import("@components/bounty"));
const CaseStudies = lazy(() => import("@components/case-studies"));
const AskAI = lazy(() => import("@components/ask-ai"));
const Contact = lazy(() => import("@components/contact"));

const BookCall = lazy(() => import("@components/book-call/index.tsx"));
const CaseStudyDetail = lazy(() => import("@components/case-studies/detail"));
const NotFound = lazy(() => import("@components/not-found/index.tsx"));
const Privacy = lazy(() => import("@components/legal/Privacy"));
const Terms = lazy(() => import("@components/legal/Terms"));

import CookieConsent from "@components/cookie-consent";
import BlockTransition from "@components/block-transition";

const SectionFallback = () => <div className="min-h-[200px]" />;

function DeferMount({ children, anchorId, minHeight = 300, rootMargin = "400px" }) {
  const [node, setNode] = useState(null);
  // The build-time render has no viewport to scroll into, so it renders every section for crawlers.
  const [shown, setShown] = useState(typeof window === "undefined");

  useEffect(() => {
    if (!node || shown) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [node, shown, rootMargin]);

  useEffect(() => {
    if (!anchorId || shown) return;
    const onNav = (e) => {
      if (e.detail === anchorId || e.detail === "all") setShown(true);
    };
    window.addEventListener("defermount:show", onNav);
    if (window.location.hash === `#${anchorId}`) setShown(true);
    return () => window.removeEventListener("defermount:show", onNav);
  }, [anchorId, shown]);

  return (
    <div id={anchorId} ref={setNode} className="scroll-mt-20" style={shown ? undefined : { minHeight }}>
      {shown ? <Suspense fallback={<SectionFallback />}>{children}</Suspense> : null}
    </div>
  );
}

const RIBBON_PHRASES = [
  "Trace the problem | follow the decisions | uncover the solution",
  "Find the problem | inspect the system | uncover what shipped",
  "Every problem leaves clues | every decision tells a story | every product leaves evidence",
  "Investigate the problem | decode the system | uncover the build",
  "The case | the clues | the solution",
];

function MainSite() {
  // The server render always includes the loader, so it covers the page from the first paint;
  // public/boot.js hides it before paint for visitors who already saw it this session.
  const [loaded, setLoaded] = useState(() => typeof window !== "undefined" && !!sessionStorage.getItem("intro_seen"));
  const [ribbonPhrase] = useState(
    () => RIBBON_PHRASES[Math.floor(Math.random() * RIBBON_PHRASES.length)]
  );
  const [ribbonPhraseEnd] = useState(
    () => RIBBON_PHRASES[Math.floor(Math.random() * RIBBON_PHRASES.length)]
  );

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <div className="bg-paper min-h-screen text-ink">
        <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
          <filter id="rough-stamp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.035 0.06" numOctaves="2" seed="7" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <ParallaxScroll />
        <Nav />
        <RevealFooter>
        <main>
          <Hero />
          <Suspense fallback={<SectionFallback />}>
            <Projects />
          </Suspense>
          {/* The arc dips below the svg box (overflow: visible), so reserve room for it. */}
          <div className="my-8 pb-[9vw] text-ink">
            <CurvedLoop
              marqueeText={ribbonPhrase.replaceAll(" | ", " ✦ ")}
              shape="arc"
              speed={2}
              curveAmount={400}
              direction="left"
              fontSize={96}
              fontWeight={700}
              separator="✦"
              className="font-gothic"
            />
          </div>
          <Suspense fallback={<SectionFallback />}>
            <Technology />
          </Suspense>
          {/* The arc dips below the svg box (overflow: visible), so reserve room for it. */}
          <div className="my-8 pb-[9vw] text-ink">
            <CurvedLoop
              marqueeText={ribbonPhraseEnd.replaceAll(" | ", " ✦ ")}
              shape="arc"
              speed={2}
              curveAmount={400}
              direction="right"
              fontSize={96}
              fontWeight={700}
              separator="✦"
              className="font-gothic"
            />
          </div>
          <DeferMount anchorId="career" minHeight={400}>
            <Career />
          </DeferMount>
          <DeferMount anchorId="education" minHeight={400}>
            <Education />
          </DeferMount>
          <DeferMount anchorId="bounty" minHeight={600}>
            <Bounty />
          </DeferMount>
          <DeferMount anchorId="case-studies" minHeight={500}>
            <CaseStudies />
          </DeferMount>
          <DeferMount anchorId="ask-ai" minHeight={500}>
            <AskAI />
          </DeferMount>
          <DeferMount anchorId="contact" minHeight={400}>
            <Contact />
          </DeferMount>
        </main>
        </RevealFooter>
      </div>
    </>
  );
}

if (typeof window !== "undefined" && "scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const lazyRoute = (node) => <Suspense fallback={<SectionFallback />}>{node}</Suspense>;

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <BlockTransition transitionKey={location.pathname} columns={5} duration={1} enableContentShift>
      <div key={location.pathname}>
        <ScrollToTop />
        <Routes location={location}>
          <Route path="/" element={<MainSite />} />
          <Route path="/book-call" element={lazyRoute(<BookCall />)} />
          <Route path="/case-study/:id" element={lazyRoute(<CaseStudyDetail />)} />
          <Route path="/privacy" element={lazyRoute(<Privacy />)} />
          <Route path="/terms" element={lazyRoute(<Terms />)} />
          <Route path="*" element={lazyRoute(<NotFound />)} />
        </Routes>
      </div>
    </BlockTransition>
  );
}

export default function App() {
  return (
    <>
      <AnimatedRoutes />
      <CookieConsent />
    </>
  );
}
