import AskAI from "@/components/ask-ai";
import Contact from "@/components/contact";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/contact");
export default function ContactPage() {
  return (
    <>
      <Contact />
      <AskAI />
    </>
  );
}
