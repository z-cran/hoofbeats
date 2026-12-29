import { set1 } from "../content/set-1.ts";
import { set2 } from "../content/set-2.ts";
import { spellings, type Prompt } from "./match.ts";

export const SETS: Prompt[][] = [set1, set2];
const prompts = new Map(SETS.flat().map((p) => [p.id, p]));
export const findPrompt = (id: string) => prompts.get(id);
export const KNOWN_TERMS: ReadonlySet<string> = new Set(
  SETS.flat().flatMap((p) => [...p.answers, ...p.traps].flatMap(spellings)),
);
/** Sets are numbered from 1. Days cycle through them. */
export const setForDay = (day: number) => ((day - 1) % SETS.length) + 1;
export function getSet(number: number): Prompt[] | undefined {
  return Number.isInteger(number) ? SETS[number - 1] : undefined;
}
/** The set a prompt belongs to, or undefined if it has been removed. */
export function setNumberOf(promptId: string): number | undefined {
  return SETS.findIndex((set) => set.some((p) => p.id === promptId)) + 1 || undefined;
}
