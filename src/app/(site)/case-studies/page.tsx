import CaseStudies from "@/components/case-studies";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/case-studies");
export default function CaseStudiesPage() {
  return <CaseStudies />;
}
