import { notFound } from "next/navigation";
import CaseStudy from "@/components/case-study";
import { caseStudies } from "@/lib/caseStudies";
import { pageMeta } from "@/lib/seo";
type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return pageMeta(`/case-studies/${id}`);
}
export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params;
  const index = caseStudies.findIndex((c) => c.id === id);
  if (index < 0) notFound();
  return <CaseStudy index={index} />;
}
