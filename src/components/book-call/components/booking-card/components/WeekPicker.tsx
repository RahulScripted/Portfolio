import { long, monthYear, weekday } from "../lib/dates";
import { cx, PICKED } from "../lib/styles";
import { MonthPicker } from "./MonthPicker";
import { NavButton } from "./NavButton";

type WeekPickerProps = {
  uid: string;
  day: Date;
  days: Date[];
  earliest: Date;
  canGoBack: boolean;
  timesOn: (day: Date) => string[];
  onShowWeek: (n: number) => void;
  onPickDay: (d: Date) => void;
  onPickDate: (d: Date) => void;
};

export function WeekPicker({ uid, day, days, earliest, canGoBack, timesOn, onShowWeek, onPickDay, onPickDate }: WeekPickerProps) {
  return (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <h3 id={`${uid}-month`} className="text-sm font-medium text-foreground">
                {monthYear.format(days[3])}
              </h3>
              <div className="flex items-center gap-1">
<MonthPicker day={day} earliest={earliest} timesOn={timesOn} onPick={onPickDate} />
                <NavButton label="Previous week" disabled={!canGoBack} onClick={() => onShowWeek(-1)}>
                  <path d="M15 18C15 18 9.00001 13.5811 9 12C8.99999 10.4188 15 6 15 6" />
                </NavButton>
                <NavButton label="Next week" onClick={() => onShowWeek(1)}>
                  <path d="M9.00005 18C9.00005 18 15 13.5811 15 12C15 10.4188 9 6 9 6" />
                </NavButton>
              </div>
            </div>
            <div role="radiogroup" aria-labelledby={`${uid}-month`} className="grid grid-cols-7 gap-1">
              {days.map((d) => {
                const open = timesOn(d).length > 0;
                const picked = d.getTime() === day.getTime();
                return (
                  <label
                    key={d.getTime()}
                    className={cx(
                      "relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-[10px] text-sm tabular-nums transition-[background-color,box-shadow] duration-150 ease-out has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                      picked
                        ? PICKED
                        : open
                          ? "cursor-pointer text-foreground hover:bg-muted"
                          : "cursor-not-allowed text-muted-foreground opacity-40",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${uid}-day`}
                      className="sr-only"
                      checked={picked}
                      disabled={!open}
                      aria-label={long.format(d)}
                      onChange={() => {
                        onPickDay(d);
                      }}
                    />
                    <span className={cx("text-xs", open && !picked && "text-muted-foreground")}>
                      {weekday.format(d)}
                    </span>
                    <span className="font-medium">{d.getDate()}</span>
                  </label>
                );
              })}
            </div>
          </div>
  );
}
