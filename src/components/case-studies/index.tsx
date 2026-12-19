import { caseStudies } from "@/lib/caseStudies";
import Reveal from "@/utilities/Reveal";
import Underline from "@/utilities/Underline";
import StudyCard from "./components/StudyCard";
export default function CaseStudies() {
  return (
    <div className="ca-grid relative min-h-[80vh] pb-32 pt-24">
      <div className="site-container">
        <Reveal>
          <p className="ca-hand text-xl">explore my work!</p>
          <Underline className="mt-1 h-2.5 w-20" />
          <h1 className="ca-display mt-3 text-[clamp(64px,10.4vw,150px)] leading-[0.95]">Featured Works</h1>
        </Reveal>
        <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal key={study.id} delay={(i % 2) * 0.1}>
              <StudyCard study={study} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
