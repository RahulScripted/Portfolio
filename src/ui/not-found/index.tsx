"use client";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
// The scene paints on a canvas during render, so it only runs in the browser.
const ScribbleStorm404 = dynamic(() => import("./components/scribble-storm"), { ssr: false });
export default function NotFound() {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-ca-surface">
      <ScribbleStorm404
        onHome={(e) => {
          e.preventDefault();
          router.push("/");
        }}
      />
    </main>
  );
}
