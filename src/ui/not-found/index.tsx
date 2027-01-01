"use client";
import dynamic from "next/dynamic";
import { triggerPageTransition } from "@/utilities/LightsaberLoader";
// The scene paints on a canvas during render, so it only runs in the browser.
const ScribbleStorm404 = dynamic(() => import("./components/scribble-storm"), { ssr: false });
export default function NotFound() {
  return (
    <main className="min-h-screen bg-ca-surface">
      <ScribbleStorm404
        onHome={(e) => {
          e.preventDefault();
          triggerPageTransition("/", {
            x: e.clientX,
            y: e.clientY,
            label: "Home",
          });
        }}
      />
    </main>
  );
}
