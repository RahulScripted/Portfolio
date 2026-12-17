"use client";

import { GravityTags } from "@/components/ui/gravity-tags";

const tags = [
  { id: "1", label: "typescript" },
  { id: "2", label: "canvas" },
  { id: "3", label: "web audio" },
  { id: "4", label: "verlet" },
  { id: "5", label: "svg filters" },
  { id: "6", label: "no dependencies" },
  { id: "7", label: "reduced motion" },
  { id: "8", label: "tokens" },
  { id: "9", label: "aria" },
  { id: "10", label: "boids" },
  { id: "11", label: "60fps" },
  { id: "12", label: "zero renders" },
];

export default function GravityTagsDemo() {
  return (
    <div className="flex w-full items-center justify-center bg-background p-6 text-foreground">
      <GravityTags tags={tags} label="Things this library uses" className="max-w-xl" />
    </div>
  );
}
