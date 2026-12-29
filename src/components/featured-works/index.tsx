import { Suspense } from "react";
import Reveal from "@/utilities/Reveal";
import { ProjectFolderSkeleton, SkeletonGroup } from "@/utilities/Skeleton";
import Sticky from "@/utilities/Sticky";
import Underline from "@/utilities/Underline";
import ProjectFolders from "./components/project-folders";
export default function FeaturedWorks() {
  return (
    <section className="ca-grid relative px-0 pb-24 pt-20 sm:pt-28">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <p className="ca-hand text-2xl">explore my work!</p>
        <Underline className="mt-1 h-3 w-24" />
        <h2 className="ca-display mt-6 text-[clamp(48px,14vw,170px)] leading-[0.92]">Featured<br />Works</h2>
        <Sticky rotate={-2.5} className="mt-8 max-w-md px-5 py-3.5 font-sans text-sm leading-snug sm:mt-10 sm:px-6 sm:py-4 sm:text-lg">
          A look at what gets built when product thinking meets solid software craft.
        </Sticky>
      </Reveal>
      <div className="mt-16 sm:mt-24 md:mt-36">
        <Suspense
          fallback={
            <SkeletonGroup label="Loading projects" className="space-y-6">
              {[0, 1, 2, 3].map((i) => (
                <ProjectFolderSkeleton key={i} index={i} />
              ))}
            </SkeletonGroup>
          }
        >
          <ProjectFolders />
        </Suspense>
      </div>
    </section>
  );
}
