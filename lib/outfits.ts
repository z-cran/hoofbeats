import { previousDate } from "./day.ts";
import { hasDay, load, store, type GameRecord } from "./progress.ts";
import type { Tier } from "./tiers.ts";

/** What an outfit asks for: finished games, days in a row, different Quaggas, or animals of one tier. */
type Goal = "games" | "streak" | Tier;
type Outfit = { id: string; name: string; earn: string; goal: Goal; count: number };

/** Roughly in the order players earn them. The art is in components/sprites.ts under the same ids. */
export const OUTFITS = [
  { id: "bandana", name: "Good patient bandana", earn: "Finish a game", goal: "games", count: 1 },
  { id: "glasses", name: "Study glasses", earn: "Earn 3 Zebras", goal: "zebra", count: 3 },
  { id: "scrubcap", name: "Scrub cap", earn: "Finish 3 games", goal: "games", count: 3 },
  { id: "flowers", name: "Flower crown", earn: "Find a Quagga", goal: "quagga", count: 1 },
  { id: "cone", name: "Cone of shame", earn: "Earn 5 Painted Horses", goal: "painted", count: 5 },
  { id: "scarf", name: "Winter scarf", earn: "Play 3 days in a row", goal: "streak", count: 3 },
  { id: "cowboy", name: "Cowboy hat", earn: "Earn 10 Horses", goal: "horse", count: 10 },
  { id: "headlamp", name: "Exam headlamp", earn: "Earn 5 Okapis", goal: "okapi", count: 5 },
  { id: "cape", name: "Hero cape", earn: "Play 7 days in a row", goal: "streak", count: 7 },
  { id: "gradcap", name: "Graduation cap", earn: "Finish 20 games", goal: "games", count: 20 },
  { id: "crown", name: "Quagga crown", earn: "Find 7 different Quaggas", goal: "quagga", count: 7 },
  { id: "horn", name: "Unicorn horn", earn: "Play 30 days in a row", goal: "streak", count: 30 },
] as const satisfies readonly Outfit[];
export type OutfitId = (typeof OUTFITS)[number]["id"];

/** Prompts whose Quagga has been found, first found first. */
export const quaggaPrompts = (log: GameRecord[]): string[] =>
  [...new Set(log.flatMap((g) => g.results.filter((r) => r.tier === "quagga").map((r) => r.promptId)))];

/** Longest run of daily games ever, so a broken streak never takes an outfit away. */
export function bestStreak(log: GameRecord[]): number {
  const days = new Set(log.filter((g) => g.mode === "daily").map((g) => g.date));
  let best = 0;
  for (const day of days) {
    let run = 0;
    for (let d = day; days.has(d); d = previousDate(d)) run++;
    best = Math.max(best, run);
  }
  return best;
}

/** How far along each outfit is, capped at what it asks for. */
export function progress(log: GameRecord[]): Record<OutfitId, number> {
  const streak = bestStreak(log), quaggas = quaggaPrompts(log).length;
  const have = (goal: Goal) => goal === "games" ? log.length : goal === "streak" ? streak : goal === "quagga" ? quaggas
    : log.reduce((n, g) => n + g.results.filter((r) => r.tier === goal).length, 0);
  return Object.fromEntries(OUTFITS.map((o) => [o.id, Math.min(o.count, have(o.goal))])) as Record<OutfitId, number>;
}
export function unlocked(log: GameRecord[]): (typeof OUTFITS)[number][] {
  const have = progress(log);
  return OUTFITS.filter((o) => have[o.id] >= o.count);
}

/** What one finished game added. Worked out from the log, so it reads the same after a refresh. */
export function gainedBy(log: GameRecord[], game: Pick<GameRecord, "mode" | "date" | "set">) {
  const at = log.findLastIndex((g) => g.mode === game.mode && (hasDay(g.mode) ? g.date === game.date : g.set === game.set));
  if (at < 0) return { outfits: [], quaggas: [] };
  const before = log.slice(0, at), after = log.slice(0, at + 1);
  const had = new Set(unlocked(before).map((o) => o.id)), known = new Set(quaggaPrompts(before));
  return { outfits: unlocked(after).filter((o) => !had.has(o.id)), quaggas: quaggaPrompts(after).filter((id) => !known.has(id)) };
}

/* The outfit being worn. app/layout.tsx reads the same key before the page paints. */
const KEY = "hoofbeats:outfit";
const listeners = new Set<() => void>();
export const isOutfit = (id: unknown): id is OutfitId => OUTFITS.some((o) => o.id === id);
export function wornOutfit(): OutfitId | null {
  const id = load<unknown>(KEY, null);
  return isOutfit(id) ? id : null;
}
export function wear(id: OutfitId | null) {
  store(KEY, id);
  listeners.forEach((tell) => tell());
}
export function onOutfitChange(tell: () => void) {
  listeners.add(tell);
  addEventListener("storage", tell);
  return () => { listeners.delete(tell); removeEventListener("storage", tell); };
}
