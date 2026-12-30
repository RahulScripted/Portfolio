import { SAMPLE } from "../data/slots";

export const sampleTimes = (day: Date) =>
  SAMPLE.filter((t, i) => t === "10:30" || (day.getDate() * 7 + i * 3) % 5 !== 0);

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const mondayOf = (d: Date) => addDays(startOfDay(d), -((d.getDay() + 6) % 7));
export const at = (day: Date, hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
};

export const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", o);
export const short = fmt({ weekday: "short", day: "numeric", month: "short" });
export const long = fmt({ weekday: "long", day: "numeric", month: "long" });
export const monthYear = fmt({ month: "long", year: "numeric" });
export const weekday = fmt({ weekday: "short" });
export const clock = fmt({ hour: "numeric", minute: "2-digit", hour12: true });
export const zone = () =>
  new Intl.DateTimeFormat("en-GB", { timeZoneName: "short" })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName")?.value;
