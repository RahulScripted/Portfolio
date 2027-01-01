export type Day = { date: string; count: number; level: number };
export type GhEvent = { type?: string; created_at?: string; payload?: { commits?: unknown[] } };
export const levelFor = (count: number) => (count === 0 ? 0 : count <= 3 ? 1 : count <= 6 ? 2 : count <= 10 ? 3 : 4);
// The contributions API lags a day or two; fill the gap up to today from recent push events.
export function fillRecentDays(days: Day[], events: GhEvent[], today: string): Day[] {
  const lastDate = days[days.length - 1]?.date;
  if (!lastDate || lastDate >= today) return days;
  const counts: Record<string, number> = {};
  for (const e of events) {
    if (e.type !== "PushEvent" || !e.created_at) continue;
    const d = e.created_at.split("T")[0];
    if (d > lastDate && d <= today) counts[d] = (counts[d] || 0) + (e.payload?.commits?.length || 1);
  }
  const out = [...days];
  const cursor = new Date(`${lastDate}T00:00:00Z`);
  for (;;) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    const date = cursor.toISOString().split("T")[0];
    if (date > today) break;
    const count = counts[date] || 0;
    out.push({ date, count, level: levelFor(count) });
  }
  return out;
}
export function yearsSince(createdAt: string | undefined, days: Day[], now = new Date()): string[] {
  const nowYear = now.getUTCFullYear();
  if (createdAt) {
    const start = new Date(createdAt).getUTCFullYear();
    return Array.from({ length: nowYear - start + 1 }, (_, i) => String(nowYear - i));
  }
  return [...new Set(days.map((d) => d.date.slice(0, 4)))].sort((a, b) => Number(b) - Number(a));
}
