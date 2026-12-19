import { caseStudies } from "@/lib/caseStudies";
import Folder from "./components/Folder";
import ScrollStack, { ScrollStackItem } from "./components/ScrollStack";
export default function ProjectFolders() {
  return (
    <div className="mx-auto w-full max-w-[1265px] overflow-x-clip px-4 sm:px-0">
      <ScrollStack
        className="project-scroll-stack"
        itemDistance={130}
        itemStackDistance={24}
        stackPosition="15%"
        itemScale={0.05}
        baseScale={0.85}
        dimAmount={0.08}
        holdDistance={200}
      >
        {caseStudies.map((study, index) => (
          <ScrollStackItem key={study.id} itemClassName="project-folder-card">
            <Folder study={study} index={index} />
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </div>
  );
}
