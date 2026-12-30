import type { Metadata } from "next";
import NotFound from "@/ui/not-found";
export const metadata: Metadata = { title: { absolute: "Page not found | Rahul Goswami" }, robots: { index: false, follow: false } };
export default function NotFoundPage() {
  return <NotFound />;
}
