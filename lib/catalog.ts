import { SETS } from "./game.ts";

/** The only facts about the content that My stats and Past days use. Swap this list to stop loading the answers. */
const CATALOG: { set: number; id: string }[] = SETS.flatMap((prompts, i) => prompts.map(({ id }) => ({ set: i + 1, id })));

export const SET_COUNT = Math.max(...CATALOG.map((p) => p.set));
export const PROMPT_IDS = CATALOG.map((p) => p.id);
/** Days cycle through the sets, which are numbered from 1. */
export const setForDay = (day: number) => ((day - 1) % SET_COUNT) + 1;
/** The set a prompt belongs to, or undefined if it has been removed. */
export const setNumberOf = (promptId: string) => CATALOG.find((p) => p.id === promptId)?.set;
