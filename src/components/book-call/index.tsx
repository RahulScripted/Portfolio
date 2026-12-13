import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuChevronLeft } from "react-icons/lu";
import { IllosBookingCard, type BookingContact } from "./BookingCard";

const CAL_USER = "rahul-goswami-wqevmv";
const CAL_EVENT = "30min";
const CAL_PAGE = `https://cal.com/${CAL_USER}/${CAL_EVENT}`;
const CAL_API = "https://api.cal.com/v2";
const DURATION = 30;
const DAYS_AHEAD = 60;

const pad = (n: number) => String(n).padStart(2, "0");
const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const visitorZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

type Slots = Map<string, string[]>;

async function loadSlots(): Promise<Slots> {
  const start = new Date();
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + DAYS_AHEAD);
  const params = new URLSearchParams({
    username: CAL_USER,
    eventTypeSlug: CAL_EVENT,
    start: dayKey(start),
    end: dayKey(end),
    timeZone: visitorZone(),
  });
  const res = await fetch(`${CAL_API}/slots?${params}`, { headers: { "cal-api-version": "2024-09-04" } });
  if (!res.ok) throw new Error(`Cal.com slots: ${res.status}`);
  const { data } = (await res.json()) as { data?: Record<string, { start: string }[]> };
  const slots: Slots = new Map();
  for (const list of Object.values(data ?? {})) {
    for (const { start: iso } of list) {
      const at = new Date(iso);
      const key = dayKey(at);
      slots.set(key, [...(slots.get(key) ?? []), `${pad(at.getHours())}:${pad(at.getMinutes())}`]);
    }
  }
  return slots;
}

async function book(start: Date, contact: BookingContact) {
  const res = await fetch(`${CAL_API}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "cal-api-version": "2024-08-13" },
    body: JSON.stringify({
      start: start.toISOString(),
      eventTypeSlug: CAL_EVENT,
      username: CAL_USER,
      attendee: { name: contact.name, email: contact.email, timeZone: visitorZone(), language: "en" },
    }),
  });
  const result = (await res.json().catch(() => ({}))) as { status?: string };
  if (!res.ok || result.status !== "success") throw new Error(`Cal.com booking: ${res.status}`);
}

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
    <div className="navoryn-theme min-h-screen bg-[var(--background)]">
      <header className="flex items-center px-5 py-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <LuChevronLeft className="size-4" /> Back to home
        </Link>
      </header>
      <main className="w-full overflow-x-clip px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s Talk About What We Can Build Together.</h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Book a 30-minute intro call. Tell me about the role or the product, and we&apos;ll walk through the problem,
            the stack and how I can help. You&apos;ll get a calendar invite with the meeting link.
          </p>
        </div>
        {slots ? (
          <IllosBookingCard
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
            className="mx-auto grid min-h-[420px] w-full max-w-[920px] place-items-center rounded-[22px] bg-card p-8 text-center text-sm text-muted-foreground shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_8%,transparent)]"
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
              <p>Loading open times…</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
