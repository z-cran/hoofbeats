import { previousDate, streak } from "./day.ts";
import type { GameRecord } from "./progress.ts";
import { TIER_IDS, TIERS, type Tier } from "./tiers.ts";
import { TOPICS, topicOf, type Topic } from "./topics.ts";

/** Daily games needed before showing an average or a chart. */
export const MIN_GAMES = 3;
/** Different prompts needed before a topic gets a score. */
export const MIN_PROMPTS = 5;
/** How far a topic must be from the next one before it is named. Scores swing widely, so fewer prompts need a wider gap: 20 points at 5 prompts, 10 at 20. */
const clearGap = (a: TopicStat, b: TopicStat) => Math.abs(a.average - b.average) >= 45 / Math.sqrt(Math.min(a.prompts, b.prompts));

export type TopicStat = { topic: Topic; prompts: number; average: number };
export type Stats = {
  /** Daily games only, oldest first. Every score, streak and average comes from these. */
  daily: { date: string; score: number }[];
  current: number; best: number; playedToday: boolean;
  bestScore: number | null; average: number | null;
  past: number; shuffle: number; practice: number;
  herd: Record<Tier, { daily: number; other: number }>;
  /** Topics with enough prompts, highest average first, then the rest, most prompts first. */
  topics: TopicStat[]; waiting: TopicStat[];
  strongest: Topic | null; toughest: Topic | null;
};

export function bestStreak(dates: string[]): number {
  let best = 0, run = 0, last = "";
  for (const date of [...new Set(dates)].sort()) {
    run = last && previousDate(date) === last ? run + 1 : 1;
    best = Math.max(best, run);
    last = date;
  }
  return best;
}

export function summarize(log: GameRecord[], today: string): Stats {
  const scores: Record<string, number> = {};
  const herd = Object.fromEntries(TIER_IDS.map((t) => [t, { daily: 0, other: 0 }])) as Stats["herd"];
  const seen = new Set<string>();
  const totals = new Map<Topic, { prompts: number; points: number }>();
  for (const game of log) {
    if (game.mode === "daily") scores[game.date] ??= game.score;
    for (const { promptId, tier } of game.results) {
      if (tier && herd[tier]) herd[tier][game.mode === "daily" ? "daily" : "other"]++;
      // The answers are shown after a game, so only the first try at a prompt says anything about a topic.
      if (seen.has(promptId)) continue;
      seen.add(promptId);
      const topic = topicOf(promptId), t = totals.get(topic) ?? { prompts: 0, points: 0 };
      totals.set(topic, { prompts: t.prompts + 1, points: t.points + (tier ? TIERS[tier]?.points ?? 0 : 0) });
    }
  }
  const daily = Object.entries(scores).map(([date, score]) => ({ date, score })).sort((a, b) => a.date.localeCompare(b.date));
  const all = [...totals].map(([topic, t]) => ({ topic, prompts: t.prompts, average: Math.round(t.points / t.prompts) }));
  const topics = all.filter((t) => t.prompts >= MIN_PROMPTS).sort((a, b) => b.average - a.average);
  // "Everything else" is a mixture, so it is never named as a strength or weakness.
  const named = topics.filter((t) => t.topic !== "other");
  const ends = (a?: TopicStat, b?: TopicStat) => (a && b && clearGap(a, b) ? a.topic : null);
  return {
    daily, current: streak(scores, today), best: bestStreak(Object.keys(scores)), playedToday: today in scores,
    bestScore: daily.length ? Math.max(...daily.map((d) => d.score)) : null,
    average: daily.length >= MIN_GAMES ? Math.round(daily.reduce((sum, d) => sum + d.score, 0) / daily.length) : null,
    ...Object.fromEntries((["past", "shuffle", "practice"] as const).map((mode) => [mode, log.filter((g) => g.mode === mode).length])) as Pick<Stats, "past" | "shuffle" | "practice">,
    herd, topics,
    waiting: all.filter((t) => t.prompts < MIN_PROMPTS && TOPICS[t.topic]).sort((a, b) => b.prompts - a.prompts),
    strongest: ends(named[0], named[1]), toughest: ends(named.at(-1), named.at(-2)),
  };
}

const savedKeys = () => { try { return Object.keys(localStorage).filter((key) => key.startsWith("hoofbeats:")); } catch { return []; } };
/** An empty log is written for every new player, so it does not count. */
export const hasData = () => savedKeys().some((key) => localStorage.getItem(key) !== "[]");
/** Removes everything Hoofbeats has stored. Other sites on the same address keep theirs. */
export const clearData = () => savedKeys().forEach((key) => localStorage.removeItem(key));
