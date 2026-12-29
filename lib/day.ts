/** Day 1. The daily set changes at midnight US Eastern. */
export const EPOCH = "2026-12-28";
const format = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
});

const utc = (date: string) => Date.parse(`${date}T00:00:00Z`);

export const easternDate = (now = new Date()) => format.format(now);
export const dayNumber = (date: string) => Math.max(1, Math.round((utc(date) - utc(EPOCH)) / 86_400_000) + 1);
export const previousDate = (date: string) => new Date(utc(date) - 86_400_000).toISOString().slice(0, 10);

/** Rejects days that do not exist, such as February 31, which Date would roll into March. */
export const isDate = (text: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(utc(text)) && new Date(utc(text)).toISOString().startsWith(text);

/** A game date in words, the same in every time zone. */
export const showDate = (date: string, options: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(utc(date));

/** Consecutive days played, ending today or yesterday. */
export function streak(played: Record<string, number>, today: string): number {
  let date = today in played ? today : previousDate(today);
  let count = 0;
  while (date in played) { count++; date = previousDate(date); }
  return count;
}
