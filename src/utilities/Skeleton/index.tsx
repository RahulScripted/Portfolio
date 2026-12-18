import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
// Animation styles live in index.css under [data-slot="skeleton"].
export function Skeleton({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="skeleton" aria-hidden="true" className={cn("relative rounded-md bg-[var(--skeleton-base)]", className)} {...props}>
      {children}
    </div>
  );
}
type GroupProps = ComponentProps<"div"> & { label?: string };
export function SkeletonGroup({ className, label = "Loading…", children, ...props }: GroupProps) {
  return (
    <div data-slot="skeleton-group" role="status" aria-busy="true" className={className} {...props}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
export function SectionSkeleton({ className }: { className?: string }) {
  return (
    <SkeletonGroup label="Loading" className={cn("mx-auto flex w-full max-w-[1380px] flex-col gap-4 px-3 py-14 sm:px-5", className)}>
      <Skeleton className="h-3 w-24 rounded-none" />
      <Skeleton className="h-9 w-2/3 max-w-[520px] rounded-none" />
      <Skeleton className="h-3 w-full max-w-[640px] rounded-none" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Skeleton className="h-48 rounded-none" />
        <Skeleton className="h-48 rounded-none" />
        <Skeleton className="h-48 rounded-none" />
      </div>
    </SkeletonGroup>
  );
}
