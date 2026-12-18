"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { emailError as checkEmail, nameError as checkName } from "../../lib/validate";
import { CardIntro } from "./components/CardIntro";
import { DoneStep } from "./components/DoneStep";
import { Icon } from "./components/Icon";
import { TextField } from "./components/TextField";
import { TimeSlots } from "./components/TimeSlots";
import { WeekPicker } from "./components/WeekPicker";
import { addDays, at, clock, mondayOf, sampleTimes, short, startOfDay, zone } from "./lib/dates";
import { cx } from "./lib/styles";
import type { BookingCardProps, BookingState } from "./types";

export function BookingCard({
  title = "Intro call",
  description = "Let's have a quick introductory conversation to understand what you're building, the challenges you're looking to solve, and the goals you want to achieve. I'll walk you through how I can contribute, share relevant experience, and explore how we can work together to bring your ideas to life. Once the call is scheduled, you'll receive a confirmation email with the meeting invitation and joining details.",
  duration = 30,
  startDate,
  getTimes = sampleTimes,
  defaultTime,
  onConfirm,
  accent,
  className,
}: BookingCardProps) {
  const uid = useId();
  const [now] = useState(() => new Date());
  const earliest = startOfDay(startDate ?? addDays(now, 1));

  const timesOn = (day: Date) => (day < earliest ? [] : getTimes(day).filter((t) => at(day, t) > now));

  const firstOpen = (from: Date) => {
    for (let i = 0; i < 60; i++) {
      const d = addDays(from, i);
      if (d >= earliest && timesOn(d).length) return d;
    }
    return from;
  };

  const [day, setDay] = useState(() => firstOpen(earliest));
  const [week, setWeek] = useState(() => mondayOf(day));
  const [time, setTime] = useState<string | null>(() =>
    defaultTime && timesOn(day).includes(defaultTime) ? defaultTime : null,
  );
  const [state, setState] = useState<BookingState>("picking");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [touched, setTouched] = useState({ name: false, email: false });
  const doneRef = useRef<HTMLHeadingElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const times = timesOn(day);
  const slots = day < earliest ? [] : getTimes(day);
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const canGoBack = week.getTime() > mondayOf(earliest).getTime();

  const pickDate = (d: Date) => {
    setDay(d);
    setWeek(mondayOf(d));
    setTime(null);
  };

  const nameError = checkName(name);
  const emailError = checkEmail(email);

  const showNameError = (attempted || touched.name) && !!nameError;
  const showEmailError = (attempted || touched.email) && !!emailError;
  const ready = !!time && !nameError && !emailError;

  const showWeek = (n: number) => {
    const next = addDays(week, n * 7);
    const open = firstOpen(next < earliest ? earliest : next);
    setWeek(next);
    setDay(mondayOf(open).getTime() === next.getTime() ? open : next);
    setTime(null);
  };

  const confirm = async () => {
    if (!time) return;
    setAttempted(true);
    if (nameError) return nameRef.current?.focus();
    if (emailError) return emailRef.current?.focus();
    setState("booking");
    try {
      const contact = { name: name.trim(), email: email.trim() };
      await (trap ? Promise.resolve() : onConfirm ? onConfirm(at(day, time), contact) : new Promise((r) => setTimeout(r, 700)));
      setState("booked");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setState("failed");
    }
  };

  const booked = state === "booked";
  const end = time ? new Date(at(day, time).getTime() + duration * 6e4) : null;

  return (
    <section
      aria-labelledby={`${uid}-title`}
      className={cx(
        "grid w-full max-w-[920px] gap-2 rounded-[22px] bg-card p-2 text-card-foreground shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_8%,transparent),0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-20px_rgb(0_0_0/0.18)] [--illos-accent:var(--primary)] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]",
        className,
      )}
      style={accent ? ({ "--illos-accent": accent } as CSSProperties) : undefined}
    >
      <CardIntro uid={uid} title={title} description={description} duration={duration} />

      <div className="grid [grid-template-areas:'step']">
        <div
          inert={booked || state === "booking"}
          className={cx(
            "flex flex-col gap-5 px-3 pt-4 pb-1 transition-[opacity,translate] duration-200 ease-out [grid-area:step] motion-reduce:transition-none md:px-4 md:pt-5",
            booked && "invisible -translate-y-1 opacity-0",
          )}
        >
          <WeekPicker
            uid={uid}
            day={day}
            days={days}
            earliest={earliest}
            canGoBack={canGoBack}
            timesOn={timesOn}
            onShowWeek={showWeek}
            onPickDay={(d) => {
              setDay(d);
              setTime(null);
            }}
            onPickDate={pickDate}
          />

          <TimeSlots
            uid={uid}
            day={day}
            slots={slots}
            times={times}
            time={time}
            onPick={(t) => {
              setTime(t);
              setState("picking");
            }}
          />

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              inputRef={nameRef}
              id={`${uid}-name`}
              label="Your name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              error={showNameError && nameError}
            />
            <TextField
              inputRef={emailRef}
              id={`${uid}-email`}
              label="Email address"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              error={showEmailError && emailError}
            />
          </div>

          <div className="mt-auto flex flex-col gap-2.5 pb-2">
            <button
              ref={confirmRef}
              type="button"
              onClick={confirm}
              disabled={!ready || state === "booking"}
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-medium text-primary-foreground transition-[background-color,opacity,transform] duration-150 ease-out outline-offset-2 hover:bg-[color-mix(in_oklab,var(--primary)_90%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
            >
              {state === "booking"
                ? "Sending…"
                : time
                  ? `Request ${short.format(day)}, ${clock.format(at(day, time))}`
                  : "Pick a time"}
            </button>
            {state === "failed" ? (
              <p role="alert" className="text-center text-xs text-foreground">
                Couldn’t book that time. Wait a minute and try again, or pick another.
              </p>
            ) : (
              <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Icon className="size-3.5">
                  <path d="M12.5 19L12.5 22" />
                  <path d="M10.5 22H14.5" />
                  <circle cx="7" cy="7" r="7" transform="matrix(-1 0 0 1 20.5 2)" />
                  <path d="M6.5 2C4.64864 3.79995 3.5 6.3082 3.5 9.08251C3.5 14.5598 7.97715 19 13.5 19C16.2255 19 18.6962 17.9187 20.5 16.165" />
                </Icon>
                Times in your time zone{zone() ? `, ${zone()}` : ""}
              </p>
            )}
          </div>
        </div>

        <DoneStep
          booked={booked}
          day={day}
          time={time}
          end={end}
          headingRef={doneRef}
          onChange={() => {
            setState("picking");
            requestAnimationFrame(() => confirmRef.current?.focus());
          }}
        />
      </div>
    </section>
  );
}
