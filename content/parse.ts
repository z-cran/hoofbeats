import type { Prompt } from "../lib/match.ts";
import type { Tier } from "../lib/tiers.ts";

const CODES: Record<string, Tier> = { h: "horse", p: "painted", m: "mule", z: "zebra", o: "okapi", q: "quagga" };

/**
 * One answer per line:   tier | Name | alias; alias | why it is in that tier
 * One trap per line:     x    | Name | alias; alias | why it is wrong
 */
export function prompt(id: string, text: string, scope: string, lines: string): Prompt {
  const out: Prompt = { id, text, scope, answers: [], traps: [] };
  for (const line of lines.split("\n")) {
    if (!line.trim()) continue;
    const [code, name, aliasText = "", note] = line.split("|").map((s) => s.trim());
    const aliases = aliasText.split(";").map((s) => s.trim()).filter(Boolean);
    if (code === "x") {
      if (!name || !note) throw new Error(`${id}: trap needs a name and a reason: ${line}`);
      out.traps.push({ name, aliases, reason: note });
    } else {
      const tier = CODES[code];
      if (!tier || !name) throw new Error(`${id}: bad line: ${line}`);
      out.answers.push({ name, tier, aliases, ...(note ? { fact: note } : {}) });
    }
  }
  return out;
}
