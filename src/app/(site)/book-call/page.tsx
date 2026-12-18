import BookCall from "@/components/book-call";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/book-call");
export default function BookCallPage() {
  return <BookCall />;
}
