import { Terms } from "@/components/legal";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/terms");
export default function TermsPage() {
  return <Terms />;
}
