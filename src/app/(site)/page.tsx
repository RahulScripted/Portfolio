import AboutMe from "@/components/about-me";
import FeaturedWorks from "@/components/featured-works";
import Hero from "@/components/hero";
import LetsTalk from "@/components/lets-talk";
import MarqueeAlongSvgPath from "@/components/ui/marquee-along-svg-path";
import ProcessStepper from "@/components/ui/process-stepper-line-art";

const MARQUEE_PATH =
  "M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5";

const MARQUEE_WORDS = ["DISCOVER", "DESIGN", "DEVELOP", "DEPLOY"];

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutMe />
      <section aria-label="Skills marquee" className="ca-grid overflow-hidden py-8 sm:py-12">
        <div className="mx-auto aspect-[996/330] w-full max-w-[1440px]">
          <MarqueeAlongSvgPath
            path={MARQUEE_PATH}
            viewBox="0 0 996 330"
            baseVelocity={7}
            slowdownOnHover={false}
            draggable
            grabCursor
            repeat={2}
            dragSensitivity={0.1}
            showPath
            pathClassName="text-ca-blue/35"
            className="h-full w-full"
            responsive
          >
            {MARQUEE_WORDS.flatMap((word) => [
              <span
                key={word}
                className="ca-display inline-flex items-center whitespace-nowrap rounded-full border-2 border-ca-ink bg-ca-surface px-4 py-1 text-2xl leading-none tracking-wide text-ca-ink shadow-[3px_3px_0_#191510]"
              >
                {word}
              </span>,
              <span
                key={`${word}-sep`}
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ca-ink bg-ca-blue text-sm text-white shadow-[2px_2px_0_#191510]"
              >
                ✦
              </span>,
            ])}
          </MarqueeAlongSvgPath>
        </div>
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
