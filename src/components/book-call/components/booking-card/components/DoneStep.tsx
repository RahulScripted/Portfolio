import type { Ref } from "react";
import { at, clock, long } from "../lib/dates";
import { cx } from "../lib/styles";
import { Countdown } from "./Countdown";
import { Icon } from "./Icon";

type DoneStepProps = {
  booked: boolean;
  day: Date;
  time: string | null;
  end: Date | null;
  headingRef: Ref<HTMLHeadingElement>;
  onChange: () => void;
};

export function DoneStep({ booked, day, time, end, headingRef, onChange }: DoneStepProps) {
  return (
        <div
          inert={!booked}
          className={cx(
            "flex flex-col items-start justify-center gap-5 px-3 py-8 transition-[opacity,translate] duration-200 ease-out [grid-area:step] motion-reduce:transition-none md:px-6",
            !booked && "invisible translate-y-1 opacity-0",
          )}
        >
          <span className="grid size-11 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--illos-accent)_14%,var(--card))] text-[var(--illos-accent)] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--illos-accent)_35%,transparent)]">
            <Icon className="size-5">
              <path d="M16 2V6M8 2V6" />
              <path d="M3 10H21" />
              <path d="M21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H12" />
              <path d="M15 20.3333C15 20.3333 15.875 20.3333 16.75 22C16.75 22 19.5294 17.8333 22 17" />
            </Icon>
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 ref={headingRef} tabIndex={-1} className="text-lg font-medium tracking-tight text-foreground outline-none">
              Call booked
            </h3>
            {time && end && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="text-foreground">{long.format(day)}</span>, {clock.format(at(day, time))} to{" "}
                {clock.format(end)}. The calendar invite with the meeting link is in your inbox.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onChange}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[10px] px-3 text-sm font-medium text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_14%,transparent)] transition-[background-color,transform] duration-150 ease-out outline-offset-2 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.97]"
          >
            Change time
          </button>
          {booked && time && <Countdown target={at(day, time)} />}
        </div>
  );
}
