import { setForDay, setNumberOf } from "./catalog.ts";
import { dayNumber, easternDate, EPOCH, previousDate } from "./day.ts";
import { ROUNDS } from "./tiers.ts";
import { hasDay, load, loadLog, type GameRecord } from "./progress.ts";

export type PastDay = {
  date: string; day: number; set: number;
  /** The score from the first time it was played. Replays come after the answers are shown, so they are kept apart. */
  score: number | null; bestReplay: number | null; onTheDay: boolean;
  unfinished: boolean;
  /** An earlier day with the same prompts. */
  sameAs: number | null;
  /** The player has finished this set before, on any day, in practice or in shuffle. */
  seen: boolean;
  /** Would give away today's set: same prompts, and the player has not met them yet. */
  spoilsToday: boolean;
};

type Options = {
  today: string; log: GameRecord[];
  setForDay: (day: number) => number;
  /** Old records have no set number, and adding sets can move one, so the prompts decide. */
  setNumberOf: (promptId: string) => number | undefined;
  unfinished: (date: string) => boolean;
};

/** The set a finished game was played on. */
export const setPlayed = (g: GameRecord, setNumberOf: Options["setNumberOf"]) => g.results.map((r) => setNumberOf(r.promptId)).find(Boolean) ?? g.set;

/** Tells which set would give away today's: the same one, when the player has neither finished today nor met its prompts. */
function spoiler({ today, log, setForDay, setNumberOf }: Omit<Options, "unfinished">) {
  const finished = log.some((g) => hasDay(g.mode) && g.date === today);
  const seen = new Set(log.map((g) => setPlayed(g, setNumberOf)));
  return (set: number) => !finished && !seen.has(set) && set === setForDay(dayNumber(today));
}

/** Every day from the first up to yesterday, newest first. */
export function pastDays({ today, log, setForDay, setNumberOf, unfinished }: Options): PastDay[] {
  const setOf = (g: GameRecord) => setPlayed(g, setNumberOf);
  const games = new Map<string, GameRecord[]>();
  for (const g of log) if (hasDay(g.mode)) games.set(g.date, [...(games.get(g.date) ?? []), g]);
  const seen = new Set(log.map(setOf));
  const spoils = spoiler({ today, log, setForDay, setNumberOf });

  const days: PastDay[] = [];
  for (let date = previousDate(today); date >= EPOCH; date = previousDate(date)) {
    const played = games.get(date) ?? [], day = dayNumber(date);
    const first = played.find((g) => g.mode === "daily") ?? played[0];
    const replays = played.filter((g) => g !== first).map((g) => g.score);
    const set = first ? setOf(played.at(-1)!) : setForDay(day);
    days.push({
      date, day, set, score: first?.score ?? null, bestReplay: replays.length ? Math.max(...replays) : null,
      onTheDay: first?.mode === "daily", unfinished: unfinished(date), sameAs: null, seen: seen.has(set), spoilsToday: !first && spoils(set),
    });
  }
  const firstDay = new Map<number, number>();
  for (const d of [...days].reverse()) {
    d.sameAs = firstDay.get(d.set) ?? null;
    if (d.sameAs === null) firstDay.set(d.set, d.day);
  }
  return days;
}

/** Whether playing this set now would give away today's. Browser only. */
export const spoilsToday = (set: number) => spoiler({ today: easternDate(), log: loadLog(), setForDay, setNumberOf })(set);

/** `pastDays` for this player, right now. Browser only. */
export const playerDays = () => pastDays({
  today: easternDate(), log: loadLog(), setForDay, setNumberOf,
  unfinished: (date) => {
    const saved = load<{ phase?: string; results?: unknown[]; recorded?: boolean } | null>(`hoofbeats:day:${date}`, null);
    return !!saved?.phase && saved.phase !== "intro" && saved.phase !== "done" && !(saved.recorded && saved.results?.length === ROUNDS);
  },
});

/** The newest day with prompts the player has not met, leaving today's set for today. */
export const nextNew = (days: PastDay[]) => days.find((d) => d.score === null && !d.unfinished && !d.seen && !d.spoilsToday);

export function byMonth(days: PastDay[]): { month: string; days: PastDay[] }[] {
  const months: { month: string; days: PastDay[] }[] = [];
  for (const d of days) {
    const month = d.date.slice(0, 7);
    if (months.at(-1)?.month !== month) months.push({ month, days: [] });
    months.at(-1)!.days.push(d);
  }
  return months;
}
