import MainBio from "./components/MainBio";
import SideNav from "./components/SideNav";
import Story from "./components/Story";
import Work from "./components/Work";
export default function About() {
  return (
    <div className="ca-grid relative overflow-x-clip">
      <SideNav />
      <div className="site-container site-container--about pb-32 pt-16">
        <h1 className="ca-display text-[clamp(110px,16vw,230px)] leading-[0.85]">About</h1>
        <MainBio />
        <Story />
        <Work />
      </div>
    </div>
  );
}
