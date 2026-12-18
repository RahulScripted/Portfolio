import Reveal from "@/utilities/Reveal";
import Sticky from "@/utilities/Sticky";
import Underline from "@/utilities/Underline";
import ProjectFolders from "./components/project-folders";
export default function FeaturedWorks() {
  return (
    <section className="ca-grid relative px-0 pb-24 pt-20 sm:pt-28">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <p className="ca-hand text-2xl">explore my work!</p>
        <Underline className="mt-1 h-3 w-24" />
        <h2 className="ca-display mt-6 text-[clamp(64px,12vw,170px)] leading-[0.92]">Featured<br />Works</h2>
        <Sticky rotate={-2.5} className="mt-10 max-w-md px-6 py-4 font-sans text-base leading-snug sm:text-lg">
          A look at what gets built when product thinking meets solid frontend craft.
        </Sticky>
      </Reveal>
      <div className="mt-20">
        <ProjectFolders />
      </div>
    </section>
  );
}
