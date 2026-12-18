import type { BookingContact } from "../components/booking-card/types";



const CAL_USER = "rahul-goswami-wqevmv";
const CAL_EVENT = "30min";
export const CAL_PAGE = `https://cal.com/${CAL_USER}/${CAL_EVENT}`;
const CAL_API = "https://api.cal.com/v2";
export const DURATION = 30;
const DAYS_AHEAD = 60;


const pad = (n: number) => String(n).padStart(2, "0");

export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const visitorZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

export type Slots = Map<string, string[]>;

export async function loadSlots(): Promise<Slots> {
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

export async function book(start: Date, contact: BookingContact) {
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
