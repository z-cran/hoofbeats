import { setForDay, setNumberOf, SET_COUNT } from "./catalog.ts";
import { dayNumber, easternDate } from "./day.ts";
import { setPlayed } from "./past.ts";
import { loadLog, type GameRecord } from "./progress.ts";

/** Shuffle leaves out today's set and the sets of this many days after it, so they stay fresh for their own day. */
export const DAYS_KEPT = 14;

type Options = {
  today: string; log: GameRecord[]; setCount: number;
  setForDay: (day: number) => number;
  setNumberOf: (promptId: string) => number | undefined;
};

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

/** Sets shuffle may offer today, in order of preference: new ones from past days, new ones from far-off days, then repeats. */
export function shufflePool({ today, log, setCount, setForDay, setNumberOf }: Options): { sets: number[]; repeat: boolean } {
  const day = dayNumber(today);
  const kept = new Set(range(day, day + DAYS_KEPT).map(setForDay)), past = new Set(range(1, day - 1).map(setForDay));
  const played = log.map((g) => setPlayed(g, setNumberOf)), seen = new Set(played);
  const open = range(1, setCount).filter((set) => !kept.has(set)), fresh = open.filter((set) => !seen.has(set));
  if (fresh.length) {
    const fromPast = fresh.filter((set) => past.has(set));
    return { sets: fromPast.length ? fromPast : fresh, repeat: false };
  }
  const notLast = open.filter((set) => set !== played.at(-1));
  return { sets: notLast.length ? notLast : open, repeat: true };
}

/** A random set for this player, or the one they were dealt if it is still allowed. Null when there is nothing to offer. Browser only. */
export function dealSet(dealt?: number): { set: number; repeat: boolean } | null {
  const { sets, repeat } = shufflePool({ today: easternDate(), log: loadLog(), setCount: SET_COUNT, setForDay, setNumberOf });
  if (!sets.length) return null;
  return { set: dealt && sets.includes(dealt) ? dealt : sets[Math.floor(Math.random() * sets.length)], repeat };
}
