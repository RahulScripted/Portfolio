export default function Skeleton({ className = "" }) {
  return <div aria-hidden="true" className={"animate-pulse bg-rule/60 " + className} />;
}

export function SectionSkeleton({ className = "" }) {
  return (
    <div role="status" aria-label="Loading" className={"mx-auto flex w-full max-w-[1380px] flex-col gap-4 px-3 py-14 sm:px-5 " + className}>
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-9 w-2/3 max-w-[520px]" />
      <Skeleton className="h-3 w-full max-w-[640px]" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    </div>
  );
}
