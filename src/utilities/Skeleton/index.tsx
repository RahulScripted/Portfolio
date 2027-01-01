// From Uiverse.io by vk-uiux - https://uiverse.io/vk-uiux/neat-goat-26
// MIT License, Copyright (c) vk-uiux (Vishal Kumar)
// Animation styles live in index.css under [data-slot="skeleton"].
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="skeleton" aria-hidden="true" className={cn("relative rounded-md", className)} {...props}>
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

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("uiverse-skeleton-card", className)}>
      <Skeleton className="mb-[15px] h-[15px] w-full rounded-[inherit]" />
      <Skeleton className="h-[100px] w-full rounded-[inherit]" />
    </div>
  );
}

export function SectionSkeleton({ className }: { className?: string }) {
  return (
    <SkeletonGroup label="Loading" className={cn("site-container flex w-full flex-col gap-4 py-14", className)}>
      <Skeleton className="h-3 w-24 rounded-none" />
      <Skeleton className="h-9 w-2/3 max-w-[520px] rounded-none" />
      <Skeleton className="h-3 w-full max-w-[640px] rounded-none" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </SkeletonGroup>
  );
}

const TAB_FIRST = "polygon(0 0, 74% 0, 100% 100%, 0 100%)";
const TAB_OTHER = "polygon(22% 0, 78% 0, 100% 100%, 0 100%)";

export function ProjectFolderSkeleton({ index = 0 }: { index?: number }) {
  const first = index === 0;
  const tabOffset = first ? 0 : Math.min(21 + (index - 1) * 24, 76);
  return (
    <div className="site-container overflow-x-clip">
      <div className="relative">
        <div
          className={
            first
              ? "flex h-16 w-[clamp(220px,24%,300px)] items-center pl-8"
              : "flex h-16 w-[clamp(180px,24%,300px)] items-center justify-center"
          }
          style={{
            background: "var(--ca-chrome)",
            clipPath: first ? TAB_FIRST : TAB_OTHER,
            marginLeft: `${tabOffset}%`,
          }}
        >
          <Skeleton className="h-3.5 w-24 rounded-sm" />
        </div>
        <div className="relative grid min-h-[384px] gap-8 bg-ca-chrome/60 px-8 pb-24 pt-14 md:grid-cols-2 md:gap-0 md:px-14">
          <div className="flex flex-col items-start md:pr-8">
            <div className="mb-5 flex items-center gap-3">
              <Skeleton className="h-3 w-3 rounded-full" />
              <Skeleton className="h-3 w-36 rounded-sm" />
            </div>
            <Skeleton className="h-12 w-3/4 max-w-[360px] rounded-sm md:h-[72px]" />
            <div className="mt-4 flex w-full max-w-lg flex-col gap-2.5">
              <Skeleton className="h-4 w-full rounded-sm" />
              <Skeleton className="h-4 w-full rounded-sm" />
              <Skeleton className="h-4 w-4/5 rounded-sm" />
            </div>
            <div className="mt-5 flex w-full max-w-lg flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <Skeleton className="h-1.5 w-1.5 shrink-0 rounded-full" />
                <Skeleton className="h-3.5 w-11/12 rounded-sm" />
              </div>
              <div className="flex items-center gap-2.5">
                <Skeleton className="h-1.5 w-1.5 shrink-0 rounded-full" />
                <Skeleton className="h-3.5 w-5/6 rounded-sm" />
              </div>
              <div className="flex items-center gap-2.5">
                <Skeleton className="h-1.5 w-1.5 shrink-0 rounded-full" />
                <Skeleton className="h-3.5 w-3/4 rounded-sm" />
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["w-20", "w-24", "w-20", "w-20", "w-16"].map((w, i) => (
                <Skeleton key={i} className={cn("h-6 rounded-full", w)} />
              ))}
            </div>
            <Skeleton className="mt-8 h-4 w-32 rounded-sm" />
          </div>
          <div className="relative md:pl-4">
            <Skeleton className="aspect-[16/10] w-full rounded-none border-4 border-[#f4f4f2]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedWorksSkeleton() {
  return (
    <SkeletonGroup label="Loading featured works" className="ca-grid relative px-0 pb-24 pt-20 sm:pt-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <Skeleton className="h-7 w-40 rounded-sm" />
        <Skeleton className="mt-1 h-3 w-24 rounded-sm" />
        <div className="mt-6 flex w-full flex-col items-center gap-3">
          <Skeleton className="h-[clamp(56px,10.5vw,148px)] w-full max-w-[660px] rounded-sm" />
          <Skeleton className="h-[clamp(56px,10.5vw,148px)] w-full max-w-[460px] rounded-sm" />
        </div>
        <Skeleton className="mt-10 h-[84px] w-full max-w-md -rotate-[2.5deg] rounded-sm" />
      </div>
      <div className="mt-32 space-y-6 sm:mt-40">
        {[0, 1, 2, 3].map((i) => (
          <ProjectFolderSkeleton key={i} index={i} />
        ))}
      </div>
    </SkeletonGroup>
  );
}

export function HomeSkeleton() {
  return (
    <SkeletonGroup label="Loading home page" className="w-full">
      {/* Hero skeleton — matches Hero/index.tsx proportions */}
      <section className="ca-grid relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pb-16 pt-4">
        <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center pt-2 text-center">
          <Skeleton className="h-6 w-28 rounded-sm" />
          <Skeleton className="mt-4 h-[clamp(90px,14vw,170px)] w-full max-w-[920px] rounded-sm" />
          <div className="mt-16 flex w-full max-w-3xl flex-col items-center gap-3 lg:mt-20">
            <Skeleton className="h-10 w-full max-w-2xl rounded-sm sm:h-12 lg:h-14" />
            <Skeleton className="h-10 w-4/5 max-w-xl rounded-sm sm:h-12 lg:h-14" />
          </div>
          <Skeleton className="mt-10 h-[62px] w-[268px] rounded-none border-2 border-ca-ink/20" />
        </div>
      </section>
      {/* About Me ("what's up") skeleton — matches AboutMe/index.tsx */}
      <section className="relative overflow-hidden px-4 pb-28 pt-20 sm:pt-28">
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center lg:max-w-[52%] xl:max-w-3xl">
          <Skeleton className="h-[54px] w-[176px] rounded-sm border-2 border-ca-ink/20" />
          <div className="mt-8 flex w-full flex-col items-center gap-3">
            <Skeleton className="h-9 w-full rounded-sm sm:h-11" />
            <Skeleton className="h-9 w-11/12 rounded-sm sm:h-11" />
            <Skeleton className="h-9 w-4/5 rounded-sm sm:h-11" />
          </div>
          <div className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-3">
            {["w-24", "w-32", "w-36", "w-28", "w-40", "w-32"].map((w, i) => (
              <Skeleton key={i} className={cn("h-8 rounded-full", w)} />
            ))}
          </div>
          <Skeleton className="mt-10 h-4 w-36 rounded-sm" />
        </div>
        <Skeleton className="pointer-events-none absolute left-[3%] top-[34%] hidden aspect-[4/5] w-[19%] max-w-[270px] -rotate-[8deg] rounded-none border-[10px] border-[#f4f4f2] lg:block" />
        <Skeleton className="pointer-events-none absolute right-[3%] top-[16%] hidden aspect-[4/5] w-[19%] max-w-[270px] rotate-[7deg] rounded-none border-[10px] border-[#f4f4f2] lg:block" />
      </section>
      {/* Featured Works skeleton */}
      <FeaturedWorksSkeleton />
    </SkeletonGroup>
  );
}

export function AboutPageSkeleton() {
  return (
    <SkeletonGroup label="Loading about page" className="site-container space-y-16 py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <Skeleton className="h-5 w-32 rounded-full" />
          <Skeleton className="h-14 w-3/4 max-w-xl rounded-[0.8rem]" />
          <Skeleton className="h-4 w-full max-w-2xl rounded-full" />
          <Skeleton className="h-4 w-11/12 max-w-xl rounded-full" />
          <Skeleton className="h-4 w-4/5 max-w-lg rounded-full" />
        </div>
        <Skeleton className="aspect-[4/5] w-full max-w-[320px] rounded-[0.8rem]" />
      </div>
      <div className="space-y-6">
        <Skeleton className="h-12 w-72 rounded-[0.8rem]" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <SkeletonCard key={i} className="border border-ca-ink/10" />
          ))}
        </div>
      </div>
    </SkeletonGroup>
  );
}

export function CaseStudiesSkeleton() {
  return (
    <SkeletonGroup label="Loading case studies" className="site-container space-y-12 py-20">
      <div className="space-y-4">
        <Skeleton className="h-5 w-36 rounded-full" />
        <Skeleton className="h-16 w-80 max-w-full rounded-[0.8rem]" />
        <Skeleton className="h-4 w-full max-w-xl rounded-full" />
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="uiverse-skeleton-card space-y-4 border border-ca-ink/10">
            <Skeleton className="aspect-[16/10] w-full rounded-[0.8rem]" />
            <Skeleton className="h-4 w-24 rounded-full" />
            <Skeleton className="h-8 w-3/4 rounded-[0.8rem]" />
            <Skeleton className="h-4 w-full rounded-full" />
            <Skeleton className="h-4 w-5/6 rounded-full" />
          </div>
        ))}
      </div>
    </SkeletonGroup>
  );
}

export function CaseStudyDetailSkeleton() {
  return (
    <SkeletonGroup label="Loading case study" className="site-container space-y-10 py-20">
      <div className="space-y-4">
        <Skeleton className="h-4 w-32 rounded-full" />
        <Skeleton className="h-14 w-3/4 max-w-2xl rounded-[0.8rem] md:h-20" />
        <Skeleton className="h-5 w-full max-w-2xl rounded-full" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonCard key={i} className="border border-ca-ink/10" />
        ))}
      </div>
      <Skeleton className="aspect-[16/9] w-full rounded-[0.8rem]" />
      <div className="space-y-4">
        <Skeleton className="h-8 w-56 rounded-[0.8rem]" />
        <Skeleton className="h-4 w-full rounded-full" />
        <Skeleton className="h-4 w-11/12 rounded-full" />
        <Skeleton className="h-4 w-4/5 rounded-full" />
      </div>
    </SkeletonGroup>
  );
}

export function PlaygroundSkeleton() {
  return (
    <SkeletonGroup label="Loading playground" className="site-container space-y-14 py-20">
      <div className="space-y-4">
        <Skeleton className="h-5 w-32 rounded-full" />
        <Skeleton className="h-16 w-72 rounded-[0.8rem]" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24 rounded-[0.8rem]" />
        ))}
      </div>
      <Skeleton className="h-[320px] w-full rounded-[0.8rem]" />
      <div className="grid gap-6 sm:grid-cols-2">
        <SkeletonCard className="border border-ca-ink/10" />
        <SkeletonCard className="border border-ca-ink/10" />
      </div>
    </SkeletonGroup>
  );
}

export function ContactSkeleton() {
  return (
    <SkeletonGroup label="Loading contact page" className="site-container space-y-16 py-20">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <Skeleton className="h-5 w-28 rounded-full" />
          <Skeleton className="h-16 w-80 max-w-full rounded-[0.8rem]" />
          <Skeleton className="h-4 w-full max-w-md rounded-full" />
          <Skeleton className="h-4 w-4/5 max-w-sm rounded-full" />
        </div>
        <div className="uiverse-skeleton-card space-y-4 border border-ca-ink/10 p-6">
          <Skeleton className="h-11 w-full rounded-[0.8rem]" />
          <Skeleton className="h-11 w-full rounded-[0.8rem]" />
          <Skeleton className="h-32 w-full rounded-[0.8rem]" />
          <Skeleton className="h-11 w-40 rounded-full" />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <SkeletonCard className="border border-ca-ink/10" />
        <SkeletonCard className="border border-ca-ink/10" />
      </div>
    </SkeletonGroup>
  );
}

export function BookCallSkeleton() {
  return (
    <SkeletonGroup label="Loading booking page" className="site-container py-20">
      <div className="grid w-full gap-4 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]">
        <div className="uiverse-skeleton-card space-y-4 border border-ca-ink/10 p-6">
          <Skeleton className="aspect-[11/8] w-full rounded-[0.8rem]" />
          <Skeleton className="h-6 w-1/2 rounded-full" />
          <Skeleton className="h-4 w-full rounded-full" />
          <Skeleton className="h-4 w-5/6 rounded-full" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-8 w-28 rounded-full" />
          </div>
        </div>
        <div className="uiverse-skeleton-card space-y-5 border border-ca-ink/10 p-6">
          <Skeleton className="h-5 w-32 rounded-full" />
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 7 }, (_, i) => (
              <Skeleton key={i} className="h-14 rounded-[10px]" />
            ))}
          </div>
          <Skeleton className="h-5 w-40 rounded-full" />
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 12 }, (_, i) => (
              <Skeleton key={i} className="h-10 rounded-[10px]" />
            ))}
          </div>
          <Skeleton className="h-11 w-full rounded-[10px]" />
        </div>
      </div>
    </SkeletonGroup>
  );
}
