import type { Tier } from "./tiers.ts";

export type Cue = "start" | "tick" | "suggest" | "reject" | "accept" | "miss" | "finish";
/** Called by the game at each moment that could make a sound. */
export function cue(_name: Cue, _tier?: Tier) { /* filled in by the sound feature */ }
