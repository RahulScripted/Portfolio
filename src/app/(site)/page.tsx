import AboutMe from "@/components/about-me";
import FeaturedWorks from "@/components/featured-works";
import Hero from "@/components/hero";
import LetsTalk from "@/components/lets-talk";
import CurvedLoop from "@/components/ui/curved-loop";
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutMe />
      <section aria-label="Skills marquee" className="ca-grid overflow-hidden py-4">
        <CurvedLoop
          marqueeText="DISCOVER · DESIGN · DEVELOP · DEPLOY"
          shape="wave"
          curveAmount={110}
          speed={1.8}
          fontSize={72}
          fontWeight={800}
          separator="·"
          separatorColor="var(--ca-blue)"
          color="var(--ca-ink)"
          className="ca-display"
          scrollBoost={0.35}
          pauseOnHover
          edgeFade={0.18}
        />
      </section>
      <FeaturedWorks />
      <LetsTalk />
    </>
  );
}
