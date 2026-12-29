import { test } from "node:test";
import assert from "node:assert/strict";
import { challengeUrl, validBeat, verdict } from "../lib/challenge.ts";

test("only scores a game can produce count as a challenge", () => {
  for (const ok of [0, 10, 25, 385, 600, 685, 700]) assert.equal(validBeat(ok), ok);
  for (const bad of [null, NaN, -10, 5, 12, 386, 690, 695, 705, 999]) assert.equal(validBeat(bad), null);
});

test("challenge links point at the same questions and keep the base path", () => {
  const day = { mode: "daily" as const, date: "2026-12-29", set: 2 };
  for (const home of ["https://x.io/hoofbeats", "https://x.io/hoofbeats/", "https://x.io/hoofbeats/?day=2026-12-29&beat=10#top", "https://x.io/hoofbeats/index.html"])
    assert.equal(challengeUrl(home, day, 385), "https://x.io/hoofbeats/?day=2026-12-29&dayset=2&beat=385");
  assert.equal(challengeUrl("http://localhost:3000/", { ...day, mode: "past" }, 0), "http://localhost:3000/?day=2026-12-29&dayset=2&beat=0");
  assert.equal(challengeUrl("https://x.io/hoofbeats/?set=2", { ...day, mode: "practice" }, 385), "https://x.io/hoofbeats/?set=2&beat=385");
});

test("verdicts", () => {
  assert.equal(verdict(400, 385).outcome, "win");
  assert.equal(verdict(385, 385).outcome, "tie");
  assert.equal(verdict(385, 400).title, "So close!");
  assert.equal(verdict(0, 400).outcome, "lose");
});
