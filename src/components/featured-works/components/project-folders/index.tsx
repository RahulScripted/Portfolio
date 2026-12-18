import { caseStudies } from "@/lib/caseStudies";
import Reveal from "@/utilities/Reveal";
import Folder from "./components/Folder";
export default function ProjectFolders() {
  return (
    <div className="mx-auto w-full max-w-[1265px] px-4 sm:px-0">
      {caseStudies.map((study, i) => (
        <Reveal key={study.id} y={40} className="relative">
          <Folder study={study} index={i} />
        </Reveal>
      ))}
    </div>
  );
}
