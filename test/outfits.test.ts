import { test } from "node:test";
import assert from "node:assert/strict";
import { bestStreak, gainedBy, OUTFITS, progress, quaggaPrompts, unlocked } from "../lib/outfits.ts";
import type { GameRecord, Mode } from "../lib/progress.ts";
import type { Tier } from "../lib/tiers.ts";
import { COSTUMES } from "../components/sprites.ts";
import { sticker } from "../components/stickers.ts";
import { catalog } from "../lib/catalog.ts";

const game = (date: string, tiers: (Tier | null)[] = [], mode: Mode = "daily", set = 1): GameRecord =>
  ({ mode, date, set, score: 0, finishedAt: 0, results: tiers.map((tier, i) => ({ promptId: `${set}-${i}`, answer: tier, tier })) });
const ids = (log: GameRecord[]) => unlocked(log).map((o) => o.id);

test("a new player has no outfits, and the first finished game gives one", () => {
  assert.deepEqual(ids([]), []);
  assert.deepEqual(ids([game("", [null], "practice")]), ["bandana"]);
});
test("a broken streak keeps its outfit, across a month end, and only daily games count", () => {
  const log = ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-09"].map((d) => game(d));
  assert.equal(bestStreak(log), 3);
  assert.ok(ids(log).includes("scarf"));
  assert.equal(bestStreak([game("2026-12-28"), game("2026-12-29", [], "past"), game("2026-12-30")]), 1);
});
test("finding the same Quagga again does not count twice", () => {
  const log = [game("", ["quagga"], "practice"), game("", ["quagga"], "practice"), game("", ["horse", "quagga"], "practice")];
  assert.deepEqual(quaggaPrompts(log), ["1-0", "1-1"]);
  assert.equal(progress(log).crown, 2);
});
test("progress never passes what an outfit asks for", () => {
  const have = progress(Array.from({ length: 50 }, () => game("2026-12-28", ["horse", "zebra", "okapi"])));
  for (const o of OUTFITS) assert.ok(have[o.id] <= o.count, o.id);
});
test("results name only what that game added, even after later games", () => {
  const first = game("2026-12-28", ["quagga"]), second = game("2026-12-29", ["zebra", "zebra", "zebra"]);
  const log = [first, second, game("2026-12-30")];
  assert.deepEqual(gainedBy(log, first).outfits.map((o) => o.id), ["bandana", "flowers"]);
  assert.deepEqual(gainedBy(log, first).quaggas, ["1-0"]);
  assert.deepEqual(gainedBy(log, second).outfits.map((o) => o.id), ["glasses"]);
  assert.deepEqual(gainedBy(log, game("2027-02-02")), { outfits: [], quaggas: [] });
});
test("a replayed set is judged by its latest game", () => {
  const log = [game("", ["horse"], "practice"), game("", ["quagga"], "practice")];
  assert.deepEqual(gainedBy(log, log[1]).outfits.map((o) => o.id), ["flowers"]);
});
test("every outfit has art, and it stays clear of the top of the screen", () => {
  for (const o of OUTFITS) {
    const c = COSTUMES[o.id];
    assert.ok(c.back || c.neck || c.halo || c.face || c.top, o.id);
    assert.ok((c.top?.y ?? 0) >= -4, o.id);
  }
});
test("stickers are stable and all different", () => {
  const all = [...catalog().map((c) => c.promptId), ...Array.from({ length: 300 }, (_, i) => `prompt-${i}`)];
  const seen = new Set(all.map((id) => { const s = sticker(id); return JSON.stringify([s.grid, s.colors]); }));
  assert.equal(seen.size, all.length);
  for (const id of all) assert.ok(sticker(id).grid.length === 44 && sticker(id).grid.every((r) => r.length === 44), id);
});
