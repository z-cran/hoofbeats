import index from "../content/index.json" with { type: "json" };
import type { Prompt } from "./match.ts";

/**
 * Light facts about every set, small enough to load everywhere. The answer lists are
 * large, so `loadSet` fetches one set at a time. `npm run catalog` rebuilds the JSON.
 */
const SETS: string[][] = index;

export const SET_COUNT = SETS.length;
export const PROMPT_IDS = SETS.flat();
/** Days cycle through the sets, which are numbered from 1. */
export const setForDay = (day: number) => ((day - 1) % SET_COUNT) + 1;
/** The set a prompt belongs to, or undefined if it has been removed. */
export const setNumberOf = (promptId: string) => SETS.findIndex((ids) => ids.includes(promptId)) + 1 || undefined;
/** Whether this day could have had this set, now or when there were fewer sets. Keeps edited links away from upcoming sets. */
export const couldBeSetFor = (day: number, set: number) => SETS.some((_, i) => ((day - 1) % (i + 1)) + 1 === set);
/** The set a saved game was played on. Any prompt that still exists will do. */
export const setOfResults = (results: { promptId: string }[]) => results.map((r) => setNumberOf(r.promptId)).find(Boolean);
export const isSet = (set: number) => Number.isInteger(set) && set >= 1 && set <= SET_COUNT;

export async function loadSet(set: number): Promise<Prompt[]> {
  const file = await import(`../content/set-${set}.ts`);
  return file[`set${set}`];
}
