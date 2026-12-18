import { Skeleton as Block, SkeletonGroup } from "@/components/ui/gooseui-skeleton";
import { cn } from "@/lib/utils";

export { SkeletonGroup };

export default function Skeleton({ className = "", ...props }) {
  return <Block aria-hidden="true" className={cn("rounded-none", className)} {...props} />;
}

export function SectionSkeleton({ className = "" }) {
  return (
    <SkeletonGroup
      label="Loading"
      className={cn("mx-auto flex w-full max-w-[1380px] flex-col gap-4 px-3 py-14 sm:px-5", className)}
    >
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-9 w-2/3 max-w-[520px]" />
      <Skeleton className="h-3 w-full max-w-[640px]" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    </SkeletonGroup>
  );
}
