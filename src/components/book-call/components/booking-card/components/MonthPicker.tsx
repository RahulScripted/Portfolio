"use client";

import { useEffect, useRef, useState } from "react";
import { addDays, long, mondayOf, monthYear, weekday } from "../lib/dates";
import { cx, PICKED } from "../lib/styles";
import { NavButton } from "./NavButton";

type MonthPickerProps = {
  day: Date;
  earliest: Date;
  timesOn: (day: Date) => string[];
  onPick: (d: Date) => void;
};

export function MonthPicker({ day, earliest, timesOn, onPick }: MonthPickerProps) {
  const [calOpen, setCalOpen] = useState(false);
  const [view, setView] = useState(() => new Date(day.getFullYear(), day.getMonth(), 1));
  const calRef = useRef<HTMLDivElement>(null);

  const lead = (view.getDay() + 6) % 7;
  const monthDays = Array.from(
    { length: new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate() },
    (_, i) => addDays(view, i),
  );
  const canViewBack = view.getTime() > new Date(earliest.getFullYear(), earliest.getMonth(), 1).getTime();

  useEffect(() => {
    if (!calOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!calRef.current?.contains(e.target as Node)) setCalOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCalOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [calOpen]);

  return (
                <div ref={calRef} className="relative">
                  <NavButton
                    label="Open calendar"
                    expanded={calOpen}
                    onClick={() => {
                      setView(new Date(day.getFullYear(), day.getMonth(), 1));
                      setCalOpen((o) => !o);
                    }}
                  >
                    <path d="M16 2V6M8 2V6" />
                    <path d="M3 10H21" />
                    <path d="M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z" />
                  </NavButton>
                  {calOpen && (
                    <div
                      role="dialog"
                      aria-label="Choose a date"
                      className="absolute top-full right-0 z-30 mt-2 w-[19rem] max-w-[calc(100vw-3rem)] rounded-[14px] bg-card p-3 text-card-foreground shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent),0_16px_40px_-12px_rgb(0_0_0/0.25)]"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="pl-1 text-sm font-medium text-foreground">{monthYear.format(view)}</span>
                        <div className="flex items-center">
                          <NavButton
                            label="Previous month"
                            disabled={!canViewBack}
                            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
                          >
                            <path d="M15 18C15 18 9.00001 13.5811 9 12C8.99999 10.4188 15 6 15 6" />
                          </NavButton>
                          <NavButton
                            label="Next month"
                            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
                          >
                            <path d="M9.00005 18C9.00005 18 15 13.5811 15 12C15 10.4188 9 6 9 6" />
                          </NavButton>
                        </div>
                      </div>
                      <div aria-hidden="true" className="grid grid-cols-7 text-center text-xs text-muted-foreground">
                        {Array.from({ length: 7 }, (_, i) => (
                          <span key={i}>{weekday.format(addDays(mondayOf(view), i)).slice(0, 2)}</span>
                        ))}
                      </div>
                      <div className="mt-1 grid grid-cols-7 gap-0.5">
                        {Array.from({ length: lead }, (_, i) => (
                          <span key={`gap-${i}`} aria-hidden="true" />
                        ))}
                        {monthDays.map((d) => {
                          const open = timesOn(d).length > 0;
                          const picked = d.getTime() === day.getTime();
                          return (
                            <button
                              key={d.getTime()}
                              type="button"
                              disabled={!open}
                              aria-label={long.format(d)}
                              aria-pressed={picked}
                              onClick={() => {
                                onPick(d);
                                setCalOpen(false);
                              }}
                              className={cx(
                                "grid h-9 place-items-center rounded-[8px] text-sm tabular-nums outline-offset-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring",
                                picked
                                  ? PICKED
                                  : open
                                    ? "cursor-pointer text-foreground hover:bg-muted"
                                    : "cursor-not-allowed text-muted-foreground opacity-40",
                              )}
                            >
                              {d.getDate()}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
  );
}
