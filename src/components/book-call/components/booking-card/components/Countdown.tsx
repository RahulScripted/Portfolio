"use client";

import { Fragment, useEffect, useState } from "react";
import Counter from "@/utilities/Counter";

export function Countdown({ target }: { target: Date }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const minutesLeft = Math.max(0, Math.floor((target.getTime() - now) / 60_000));
  const parts = [
    { label: "days", value: Math.floor(minutesLeft / 1440) },
    { label: "hours", value: Math.floor((minutesLeft % 1440) / 60) },
    { label: "minutes", value: minutesLeft % 60 },
  ];

  return (
    <div className="flex w-full flex-col items-center gap-3 border-t border-border pt-6 text-center">
      <p className="text-sm font-medium text-muted-foreground">Your call starts in</p>
      <div role="timer" className="flex items-end justify-center gap-2 text-foreground sm:gap-4">
        {parts.map((part, i) => (
          <Fragment key={part.label}>
            {i > 0 && <span aria-hidden="true" className="pb-7 text-[72px] font-semibold leading-none">:</span>}
            <div className="flex flex-col items-center gap-1">
              <Counter value={part.value} minDigits={2} fontSize={72} fontWeight={600} />
              <span className="text-sm text-muted-foreground">{part.label}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
