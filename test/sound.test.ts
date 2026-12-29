import { test } from "node:test";
import assert from "node:assert/strict";
import { CHIMES, cue, setSound, soundOn, type Cue } from "../lib/sound.ts";
import { TIER_IDS } from "../lib/tiers.ts";

// Node has no Web Audio, document or localStorage, which makes it a fair stand-in for a browser that blocks them.
test("stays off and never throws where Web Audio is missing", () => {
  assert.equal(soundOn(), false);
  for (const name of ["start", "tick", "suggest", "reject", "accept", "miss", "finish"] as Cue[]) cue(name);
  setSound(true);
  assert.equal(soundOn(), false);
  setSound(false);
});

test("rarer tiers climb higher", () => {
  const tops = TIER_IDS.map((t) => Math.max(...CHIMES[t]));
  tops.slice(1).forEach((top, i) => assert.ok(top >= tops[i]));
  assert.ok(CHIMES.quagga.length > CHIMES.horse.length);
});
