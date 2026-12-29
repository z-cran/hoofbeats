/**
 * Checks question sets while they are being written, without needing the whole catalog to be up to date.
 *   npm run check-set -- 23 24              rules for each set
 *   npm run check-set -- 23 --prompts       only the prompt text, for a blind review
 *   npm run check-set -- 23 --try file.txt  which answers in "prompt-id: answer; answer" lines are accepted
 */
import { readdirSync, readFileSync } from "node:fs";
import { checkAnswer, spellings, termsIn, type Prompt } from "../lib/match.ts";
import { ROUNDS, TIER_IDS } from "../lib/tiers.ts";

const args = process.argv.slice(2), tryAt = args.indexOf("--try");
const tryFile = tryAt < 0 ? undefined : args[tryAt + 1];
const numbers = args.filter((a) => /^\d+$/.test(a)).map(Number);
if (!numbers.length || (tryAt >= 0 && !tryFile)) throw new Error("Usage: npm run check-set -- <set numbers> [--prompts | --try file.txt]");

const load = async (n: number): Promise<Prompt[]> => (await import(`../content/set-${n}.ts`))[`set${n}`];
const problems: string[] = [];

function check(n: number, set: Prompt[], takenIds: Map<string, number>) {
  if (set.length !== ROUNDS) problems.push(`set ${n}: ${set.length} prompts, needs ${ROUNDS}`);
  for (const p of set) {
    const fail = (text: string) => problems.push(`${p.id}: ${text}`);
    if (takenIds.has(p.id)) fail(`id is already used in set ${takenIds.get(p.id)}`);
    takenIds.set(p.id, n);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) fail("id is not kebab-case");
    if (!/^An? /.test(p.text)) fail(`text should start with "A" or "An": ${p.text}`);

    const counts = TIER_IDS.map((t) => p.answers.filter((a) => a.tier === t).length);
    TIER_IDS.forEach((t, i) => { if (!counts[i]) fail(`no ${t} answer`); });
    for (const t of ["painted", "quagga"]) if (p.answers.filter((a) => a.tier === t).length > 1) fail(`more than one ${t}`);
    if (!p.traps.length) fail("no traps");

    const reasons = new Map<string, string>();
    for (const a of p.answers) {
      if (!a.fact) { fail(`no reason for ${a.name}`); continue; }
      if (reasons.has(a.fact)) fail(`same reason for ${reasons.get(a.fact)} and ${a.name}`);
      reasons.set(a.fact, a.name);
    }
    const owner = new Map<string, string>();
    for (const term of [...p.answers, ...p.traps]) for (const s of spellings(term)) {
      if (!s) fail(`empty spelling for ${term.name}`);
      else if (owner.has(s) && owner.get(s) !== term.name) fail(`"${s}" belongs to ${owner.get(s)} and ${term.name}`);
      owner.set(s, term.name);
    }
    console.log(`${n} ${p.id}: ${p.answers.length} answers (${counts.join("/")}), ${p.answers.reduce((t, a) => t + a.aliases.length, 0)} aliases, ${p.traps.length} traps`);
  }
}

function tryAnswers(sets: Prompt[][], file: string) {
  for (const line of readFileSync(file, "utf8").split("\n").filter((l) => l.trim())) {
    const at = line.indexOf(":"), id = line.slice(0, at).trim();
    const set = sets.find((s) => s.some((p) => p.id === id));
    if (!set) { problems.push(`${id || line.slice(0, 40)}: not in these sets`); continue; }
    const p = set.find((x) => x.id === id)!, known = termsIn(set);
    const typed = [...new Set(line.slice(at + 1).split(";").map((s) => s.trim()).filter(Boolean))];
    const rejected: string[] = [], trapped: string[] = [], suggested: string[] = [];
    for (const t of typed) {
      const r = checkAnswer(p, t, known);
      if (r.status === "suggest") suggested.push(`${t} -> ${r.suggestion}`);
      if (r.status === "rejected") (r.reason ? trapped : rejected).push(t);
    }
    console.log(`\n${id}: ${typed.length - rejected.length - trapped.length - suggested.length} of ${typed.length} accepted`);
    if (rejected.length) console.log(`  rejected: ${rejected.join("; ")}`);
    if (trapped.length) console.log(`  rejected with a reason: ${trapped.join("; ")}`);
    if (suggested.length) console.log(`  suggested: ${suggested.join("; ")}`);
  }
}

const sets = await Promise.all(numbers.map(load));
if (args.includes("--prompts")) for (const p of sets.flat()) console.log(`${p.id}: ${p.text}. ${p.scope}`);
else if (tryFile) tryAnswers(sets, tryFile);
else {
  const files = readdirSync(new URL("../content/", import.meta.url)).flatMap((f) => f.match(/^set-(\d+)\.ts$/)?.[1] ?? []).map(Number);
  const taken = new Map<string, number>();
  for (const n of files.filter((n) => !numbers.includes(n))) for (const [, id] of readFileSync(new URL(`../content/set-${n}.ts`, import.meta.url), "utf8").matchAll(/^\s*prompt\("([^"]+)"/gm)) taken.set(id, n);
  numbers.forEach((n, i) => check(n, sets[i], taken));
}
if (problems.length) { console.log(`\n${problems.length} problems\n${problems.map((p) => `  ${p}`).join("\n")}`); process.exitCode = 1; }
else if (!tryFile && !args.includes("--prompts")) console.log("\nAll good");
