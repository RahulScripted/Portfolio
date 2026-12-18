import Footer from "@/ui/footer";
import Header from "@/ui/header";
// Pages with the shared header and footer. Book-call, legal and 404 render without them.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-ca-surface text-ca-ink">
      <div aria-hidden="true" className="ca-grain pointer-events-none fixed inset-0 z-[1] mix-blend-multiply" />
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
