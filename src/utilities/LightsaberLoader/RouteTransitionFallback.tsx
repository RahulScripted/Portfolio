import { LightsaberLoader } from "@/utilities/LightsaberLoader";

export default function RouteTransitionFallback() {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-[#151515]">
      <LightsaberLoader scale={2.4} />
    </div>
  );
}
