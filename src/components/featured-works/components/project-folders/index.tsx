import { caseStudies } from "@/lib/caseStudies";
import Reveal from "@/utilities/Reveal";
import Folder from "./components/Folder";
export default function ProjectFolders() {
  return (
    // overflow-hidden prevents the stacked tabs from creating a scrollbar while they overlap
    <div className="mx-auto w-full max-w-[1265px] overflow-hidden px-4 sm:px-0">
      {caseStudies.map((study, i) => (
        // Reveal must wrap the positioning div, not be the positioning div, so the
        // negative margin-top stacking still takes effect inside normal document flow.
        <Reveal key={study.id} y={40}>
          <Folder study={study} index={i} />
        </Reveal>
      ))}
    </div>
  );
}
