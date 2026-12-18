import { Icon } from "./Icon";
import { cx, SLOT_GRID, PICKED } from "../lib/styles";
import { at, clock, short } from "../lib/dates";

type TimeSlotsProps = {
  uid: string;
  day: Date;
  slots: string[];
  times: string[];
  time: string | null;
  onPick: (t: string) => void;
};

export function TimeSlots({ uid, day, slots, times, time, onPick }: TimeSlotsProps) {
  return (
        <div className="flex flex-col gap-3">
          <p id={`${uid}-times`} className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{short.format(day)}</span>
            {times.length ? `, ${times.length} times free` : ", no times free"}
          </p>
          <div role="radiogroup" aria-labelledby={`${uid}-times`} className={SLOT_GRID}>
            {slots.map((t) => {
              const free = times.includes(t);
              return (
              <label
                key={t}
                className={cx(
                  "flex h-10 items-center justify-center gap-1.5 rounded-[10px] text-sm font-medium tabular-nums transition-[background-color,box-shadow] duration-150 ease-out has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                  !free
                    ? "cursor-not-allowed text-muted-foreground line-through opacity-40 shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_12%,transparent)]"
                    : time === t
                      ? PICKED
                      : "cursor-pointer text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_12%,transparent)] hover:bg-muted",
                )}
              >
                <input
                  type="radio"
                  name={`${uid}-time`}
                  className="sr-only"
                  disabled={!free}
                  checked={time === t}
                  onChange={() => {
                    onPick(t);
                  }}
                />
                {free && time === t && (
                  <Icon className="size-3.5">
                    <path d="M5 14L8.5 17.5L19 6.5" />
                  </Icon>
                )}
                <span className={free && time === t ? "font-semibold" : undefined}>{clock.format(at(day, t))}</span>
              </label>
              );
            })}
          </div>
          {!times.length && <p className="text-sm text-muted-foreground">Try another day or the next week.</p>}
        </div>
  );
}
