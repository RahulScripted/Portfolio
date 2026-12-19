import About from "@/components/about";
import AboutOutro from "@/components/about/components/AboutOutro";
import Technology from "@/components/technology";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/about");
export default function AboutPage() {
  return (
    <>
      <About />
      <Technology />
      <AboutOutro />
    </>
  );
}
