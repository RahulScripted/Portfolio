import Bounty from "@/components/bounty";
import Playground from "@/components/playground";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/playground");
export default function PlaygroundPage() {
  return (
    <>
      <Playground />
      <Bounty />
    </>
  );
}
