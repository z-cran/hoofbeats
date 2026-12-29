import { TIERS, type Tier } from "./tiers.ts";

/** Everything a player has done lives in localStorage on their device. */
export function load<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback; } catch { return fallback; }
}
export function store(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: play on without saving */ }
}

/** daily: today's game, counts toward the streak. past: an earlier day. practice: a set opened directly. shuffle: a random set. */
export type Mode = "daily" | "past" | "practice" | "shuffle";
/** Whether a game belongs to a day. Practice and shuffle games belong only to their set. */
export const hasDay = (mode: Mode) => mode === "daily" || mode === "past";
export type RoundRecord = { promptId: string; answer: string | null; tier: Tier | null };
export type GameRecord = { mode: Mode; date: string; set: number; score: number; finishedAt: number; results: RoundRecord[] };

const LOG = "hoofbeats:log";
export const HISTORY = "hoofbeats:history";
/** Daily scores by date. The streak is worked out from this. */
export const loadHistory = () => load<Record<string, number>>(HISTORY, {});

export const points = (results: { tier: Tier | null }[]) => results.reduce((sum, r) => sum + (r.tier ? TIERS[r.tier].points : 0), 0);

/** Every finished game, oldest first. The first call collects games finished before the log existed. */
export function loadLog(): GameRecord[] {
  const log = load<GameRecord[] | null>(LOG, null);
  if (log) return log;
  const found: GameRecord[] = [];
  try {
    for (const key of Object.keys(localStorage)) {
      const [, kind, id] = key.match(/^hoofbeats:(day|set):(.+)$/) ?? [];
      const saved = kind && load<{ phase?: string; results?: RoundRecord[] } | null>(key, null);
      if (!saved || saved.phase !== "done" || !saved.results) continue;
      found.push({
        mode: kind === "day" ? "daily" : "practice", date: kind === "day" ? id : "", set: kind === "set" ? Number(id) : 0,
        score: points(saved.results), finishedAt: kind === "day" ? Date.parse(`${id}T17:00:00Z`) : 0,
        results: saved.results.map(({ promptId, answer, tier }) => ({ promptId, answer, tier })),
      });
    }
  } catch { /* storage blocked */ }
  found.sort((a, b) => a.finishedAt - b.finishedAt);
  store(LOG, found);
  return found;
}

export function recordGame(game: Omit<GameRecord, "score" | "finishedAt">) {
  const log = loadLog(), score = points(game.results);
  if (game.mode === "daily") {
    if (log.some((g) => g.mode === "daily" && g.date === game.date)) return;
    store(HISTORY, { ...loadHistory(), [game.date]: score });
  }
  store(LOG, [...log, {
    ...game, score, finishedAt: Date.now(),
    results: game.results.map(({ promptId, answer, tier }) => ({ promptId, answer, tier })),
  }]);
}
