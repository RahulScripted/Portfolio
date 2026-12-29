import AskAI from "@/components/ask-ai";
import Bounty from "@/components/bounty";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/playground");
export default function PlaygroundPage() {
  return (
    <>
      <Bounty />
      <AskAI />
    </>
  );
}
