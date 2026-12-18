"use client";

import { useEffect, useState } from "react";
import { Skeleton, SkeletonGroup } from "@/utilities/Skeleton";
import { BookingCard } from "./components/booking-card";
import { SLOT_GRID } from "./components/booking-card/lib/styles";
import { book, CAL_PAGE, DURATION, dayKey, loadSlots, type Slots } from "./lib/cal";


export default function BookCall() {
  const [slots, setSlots] = useState<Slots | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    loadSlots()
      .then((s) => alive && setSlots(s))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="book-call-theme ca-grid">
      <div className="w-full overflow-x-clip px-5 pb-24 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <p className="ca-hand text-2xl text-ca-ink">book a call</p>
          <h1 className="ca-display mt-3 text-[clamp(48px,7vw,96px)] leading-[0.95] text-ca-ink">Let&apos;s build together</h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Book a 30-minute intro call. Tell me about the role or the product, and we&apos;ll walk through the problem,
            the stack and how I can help. You&apos;ll get a calendar invite with the meeting link.
          </p>
        </div>
        {slots ? (
          <BookingCard
            title="Intro call with Rahul"
            description="Let's have a quick introductory conversation to understand what you're building, the challenges you're looking to solve, and the goals you want to achieve. I'll walk you through how I can contribute, share relevant experience, and explore how we can work together to bring your ideas to life. Once the call is scheduled, you'll receive a confirmation email with the meeting invitation and joining details."
            duration={DURATION}
            startDate={new Date()}
            getTimes={(day) => slots.get(dayKey(day)) ?? []}
            onConfirm={book}
            className="mx-auto max-w-none"
          />
        ) : (
          <div
            role="status"
            className="mx-auto grid min-h-[420px] w-full place-items-center rounded-[22px] bg-card p-2 text-center text-sm text-muted-foreground shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_8%,transparent)]"
          >
            {failed ? (
              <p>
                Couldn&apos;t load open times.{" "}
                <a href={CAL_PAGE} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4">
                  Book on Cal.com instead
                </a>
                .
              </p>
            ) : (
              <SkeletonGroup label="Loading open times" className="grid w-full gap-2 self-stretch text-left md:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]">
                <div className="flex flex-col">
                  <Skeleton className="aspect-[11/8] rounded-[14px]" />
                  <div className="flex flex-col gap-4 px-3 pt-5 pb-3 md:px-4">
                    <Skeleton className="h-6 w-1/2 rounded" />
                    <div className="flex flex-col gap-2">
                      {["w-full", "w-full", "w-11/12", "w-full", "w-5/6", "w-2/3"].map((w, i) => (
                        <Skeleton key={i} className={`h-3.5 rounded ${w}`} />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-20 rounded-full" />
                      <Skeleton className="h-8 w-28 rounded-full" />
                    </div>
                    <Skeleton className="mt-2 h-12 w-[240px] max-w-[80%] self-end rounded" />
                  </div>
                </div>
                <div className="flex flex-col gap-5 px-3 pt-4 pb-1 md:px-4 md:pt-5">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-5 w-28 rounded" />
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => <Skeleton key={i} className="size-10 rounded-[10px]" />)}
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 7 }, (_, i) => <Skeleton key={i} className="h-14 rounded-[10px]" />)}
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Skeleton className="h-5 w-40 rounded" />
                    <div className={SLOT_GRID}>
                      {Array.from({ length: 16 }, (_, i) => <Skeleton key={i} className="h-10 rounded-[10px]" />)}
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[0, 1].map((i) => (
                      <div key={i} className="flex flex-col gap-1.5">
                        <Skeleton className="h-4 w-24 rounded" />
                        <Skeleton className="h-10 rounded-[10px]" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-col items-center gap-2.5 pb-2">
                    <Skeleton className="h-10 w-full rounded-[10px]" />
                    <Skeleton className="h-4 w-48 rounded" />
                  </div>
                </div>
              </SkeletonGroup>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
