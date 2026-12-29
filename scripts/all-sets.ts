import { readdirSync } from "node:fs";
import type { Prompt } from "../lib/match.ts";

/** Every set in order, for scripts and tests. The app loads one at a time through lib/catalog.ts. */
const count = readdirSync(new URL("../content/", import.meta.url)).filter((f) => /^set-\d+\.ts$/.test(f)).length;
export const SETS: Prompt[][] = await Promise.all(
  Array.from({ length: count }, async (_, i) => (await import(`../content/set-${i + 1}.ts`))[`set${i + 1}`]),
);
export const index = SETS.map((set) => set.map((p) => p.id));
export const gems = SETS.flatMap((prompts, i) => prompts.map((p) => {
  const gem = p.answers.find((a) => a.tier === "quagga")!;
  return { set: i + 1, promptId: p.id, text: p.text, quagga: gem.name, fact: gem.fact ?? "" };
}));
