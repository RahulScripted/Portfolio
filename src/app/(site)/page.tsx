import AboutMe from "@/components/about-me";
import FeaturedWorks from "@/components/featured-works";
import Hero from "@/components/hero";
import LetsTalk from "@/components/lets-talk";
import TextLoop from "@/components/ui/text-loop";
import ProcessStepper from "@/components/ui/process-stepper-line-art";
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutMe />
      <section aria-label="Skills marquee" className="ca-grid overflow-hidden py-4">
        <TextLoop
          text="DISCOVER · DESIGN · DEVELOP · DEPLOY"
          shape="wave"
          speed={90}
          direction="forward"
          separator="✦"
          curviness={90}
          tilt={0}
          fontSize={46}
          fontWeight={800}
          letterSpacing={2}
          uppercase
          ribbon
          ribbonColor="#2b57d6"
          ribbonWidth={86}
          edgeFade={0}
          cross={false}
          crossAngle={16}
          draggable={false}
          scrollBoost={0}
          outline={false}
          pauseOnHover
        />
      </section>
      <FeaturedWorks />
      <ProcessStepper
        eyebrow="The Process"
        heading="Behind Every Great Build"
        stepLength={60}
        drawSpeed={1}
      />
      <LetsTalk />
    </>
  );
}
