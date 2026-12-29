import { test } from "node:test";
import assert from "node:assert/strict";
import { challengeUrl } from "../lib/challenge.ts";
import { gainedBy } from "../lib/outfits.ts";
import { pastDays } from "../lib/past.ts";
import type { GameRecord, Mode } from "../lib/progress.ts";
import { DAYS_KEPT, shufflePool } from "../lib/shuffle.ts";
import { summarize } from "../lib/stats.ts";

const game = (set: number, mode: Mode = "shuffle", date = "2026-12-28"): GameRecord => ({ mode, date, set, score: 0, finishedAt: 0, results: [] });
const pool = (today: string, played: number[] = [], setCount = 32) => shufflePool({
  today, log: played.map((set) => game(set)), setCount, setForDay: (d) => ((d - 1) % setCount) + 1, setNumberOf: () => undefined,
});
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

test("shuffle offers unplayed past days first, then far-off days", () => {
  assert.deepEqual(pool("2026-12-31"), { sets: [1, 2, 3], repeat: false }); // day 4
  assert.deepEqual(pool("2026-12-31", [2]).sets, [1, 3]);
  assert.deepEqual(pool("2026-12-31", [1, 2, 3]), { sets: range(4 + DAYS_KEPT + 1, 32), repeat: false });
  assert.deepEqual(pool("2026-12-28").sets, range(DAYS_KEPT + 2, 32)); // no past days yet
});

test("shuffle never offers today or the days right after it, even once sets repeat", () => {
  for (let day = 1; day <= 100; day++) {
    const today = new Date(Date.UTC(2026, 11, 27 + day)).toISOString().slice(0, 10);
    const kept = range(day, day + DAYS_KEPT).map((d) => ((d - 1) % 32) + 1);
    for (const played of [[], range(1, 32)]) {
      const { sets } = pool(today, played);
      assert.ok(sets.length && !sets.some((s) => kept.includes(s)), `day ${day}`);
    }
  }
});

test("when everything is played, shuffle repeats sets but not the last one", () => {
  const { sets, repeat } = pool("2026-12-31", [...range(1, 32), 20]);
  assert.ok(repeat && sets.includes(1) && !sets.includes(20));
  assert.deepEqual(pool("2026-12-28", [], 10), { sets: [], repeat: true }); // too few sets
});

test("a shuffle game never counts as a day's game", () => {
  const log = [game(1), game(7)];
  const s = summarize(log, "2026-12-28");
  assert.deepEqual([s.daily, s.current, s.shuffle, s.past, s.practice], [[], 0, 2, 0, 0]);
  const [day] = pastDays({ today: "2026-12-29", log, setForDay: (d) => d, setNumberOf: () => undefined, unfinished: () => false });
  assert.deepEqual([day.score, day.seen], [null, true]);
});

test("each shuffle game on one day keeps its own unlocks, and challenges link to the set", () => {
  const quagga = { ...game(7), results: [{ promptId: "a", answer: "x", tier: "quagga" as const }] };
  assert.deepEqual(gainedBy([quagga, game(8)], quagga).quaggas, ["a"]);
  assert.deepEqual(gainedBy([quagga, game(8)], game(8)).quaggas, []);
  assert.equal(challengeUrl("https://x.test/hoofbeats/?shuffle=1", game(7), 100), "https://x.test/hoofbeats/?set=7&beat=100");
});
