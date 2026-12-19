import { featuredProjects } from "./data/projects";
import Folder from "./components/Folder";
import StackingCard from "@/components/ui/stacking-card";
export default function ProjectFolders() {
  return (
    <div className="site-container overflow-x-clip">
      <StackingCard className="project-stacking-card">
        {featuredProjects.map((project, index) => (
          <Folder key={project.id} project={project} index={index} />
        ))}
      </StackingCard>
    </div>
  );
}
