import { test } from "node:test";
import assert from "node:assert/strict";
import { isDate, showDate } from "../lib/day.ts";
import { PROMPT_IDS } from "../lib/catalog.ts";
import { byMonth, nextNew, pastDays } from "../lib/past.ts";
import type { GameRecord, Mode } from "../lib/progress.ts";
import { bestStreak, MIN_PROMPTS, summarize } from "../lib/stats.ts";
import type { Tier } from "../lib/tiers.ts";
import { topicOf } from "../lib/topics.ts";

const game = (mode: Mode, date: string, score: number, set = 1, answers: [string, Tier | null][] = []): GameRecord =>
  ({ mode, date, set, score, finishedAt: 0, results: answers.map(([promptId, tier]) => ({ promptId, tier, answer: tier && "x" })) });
const days = (today: string, log: GameRecord[] = [], sets = 3) =>
  pastDays({ today, log, setForDay: (d) => ((d - 1) % sets) + 1, setNumberOf: () => undefined, unfinished: () => false });

test("only real dates are accepted", () => {
  assert.ok(isDate("2028-02-29"));
  for (const bad of ["2027-02-29", "2027-02-31", "2027-13-01", "2027-1-1", "", "x"]) assert.equal(isDate(bad), false, bad);
  assert.equal(showDate("2026-12-28"), "Mon, Dec 28");
});

test("replays and practice never touch daily numbers", () => {
  const s = summarize([game("daily", "2026-12-28", 200), game("past", "2026-12-28", 700), game("past", "2026-12-29", 650), game("practice", "2026-12-30", 700), game("daily", "2026-12-30", 100)], "2026-12-31");
  assert.deepEqual(s.daily, [{ date: "2026-12-28", score: 200 }, { date: "2026-12-30", score: 100 }]);
  assert.deepEqual([s.current, s.best, s.bestScore, s.average, s.past, s.practice], [1, 1, 200, null, 2, 1]);
});

test("best streak spans months and ignores gaps", () => {
  assert.equal(bestStreak([]), 0);
  assert.equal(bestStreak(["2027-01-05", "2026-12-31", "2027-01-01", "2026-12-30"]), 3);
});

test("the herd keeps daily animals apart", () => {
  const s = summarize([game("daily", "2026-12-28", 60, 1, [["a", "zebra"], ["b", null]]), game("past", "2026-12-28", 60, 1, [["a", "zebra"]])], "2026-12-28");
  assert.deepEqual(s.herd.zebra, { daily: 1, other: 1 });
});

test("topics use first tries, need enough prompts and a clear gap", () => {
  const many = (prefix: string, n: number, tier: Tier | null) => Array.from({ length: n }, (_, i) => [`${prefix}-${i}`, tier] as [string, Tier | null]);
  const first = [...many("horse", MIN_PROMPTS, "okapi"), ...many("dog", MIN_PROMPTS, "horse"), ...many("cattle", MIN_PROMPTS - 1, null)];
  const s = summarize([game("daily", "2026-12-28", 0, 1, first), game("past", "2026-12-28", 0, 1, many("dog", MIN_PROMPTS, "quagga"))], "2026-12-28");
  assert.deepEqual([s.strongest, s.toughest], ["equine", "small"]);
  assert.equal(s.topics.find((t) => t.topic === "small")!.average, 10);
  assert.deepEqual(s.waiting.map((t) => t.topic), ["food"]);
  const close = summarize([game("daily", "2026-12-28", 0, 1, [...many("horse", 5, "horse"), ...many("dog", 5, "painted"), ...many("mystery", 5, "quagga")])], "2026-12-28");
  assert.deepEqual([close.strongest, close.toughest], [null, null]); // 5 points apart, and "Everything else" is never named
});

test("unlisted prompts fall back to a topic", (t) => {
  assert.equal(topicOf("foal-diarrhea"), "equine");
  assert.equal(topicOf("cattle-vaccine"), "infectious");
  assert.equal(topicOf("brand-new-idea"), "other");
  assert.equal(topicOf("category"), "other"); // whole words only, not "cat"
  const loose = PROMPT_IDS.filter((id) => topicOf(id) === "other");
  if (loose.length) t.diagnostic(`Add to lib/topics.ts: ${loose.join(", ")}`);
});

test("past days run from the first day to yesterday", () => {
  assert.deepEqual(days("2026-12-28"), []);
  assert.deepEqual(days("2026-12-01"), []);
  assert.deepEqual(days("2026-12-30").map((d) => [d.date, d.day]), [["2026-12-29", 2], ["2026-12-28", 1]]);
  const year = days("2027-12-28");
  assert.equal(year.length, 365);
  assert.equal(byMonth(year).length, 13);
  assert.equal(byMonth(year)[0].month, "2027-12");
});

test("repeats are marked, and the suggestion is unseen and not today's set", () => {
  // Three sets, day 7 today: day 7 = day 4 = day 1.
  const list = days("2027-01-03", [game("daily", "2026-12-29", 90, 2)]);
  assert.deepEqual(list.map((d) => [d.day, d.sameAs, d.seen, d.spoilsToday]),
    [[6, 3, false, false], [5, 2, true, false], [4, 1, false, true], [3, null, false, false], [2, null, true, false], [1, null, false, true]]);
  assert.equal(nextNew(list)!.day, 6);
});

test("the first score is kept and replays are shown apart", () => {
  const [d] = days("2026-12-29", [game("past", "2026-12-28", 500), game("daily", "2026-12-28", 120), game("past", "2026-12-28", 300)]);
  assert.deepEqual([d.score, d.bestReplay, d.onTheDay], [120, 500, true]);
});
