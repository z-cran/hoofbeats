import { SETS } from "./game.ts";

/** All the sticker book needs to know about a prompt. This is the only place it touches the answer lists. */
export type CatalogEntry = { set: number; promptId: string; text: string; quagga: string; fact: string };

/** Every prompt in book order: set 1 first. */
export function catalog(): CatalogEntry[] {
  return SETS.flatMap((prompts, i) => prompts.map((p) => {
    const gem = p.answers.find((a) => a.tier === "quagga")!;
    return { set: i + 1, promptId: p.id, text: p.text, quagga: gem.name, fact: gem.fact ?? "" };
  }));
}
