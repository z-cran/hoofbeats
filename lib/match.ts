import type { Tier } from "./tiers.ts";

export type Answer = { name: string; tier: Tier; aliases: string[]; fact?: string };
/** A tempting wrong answer, rejected with a short explanation. */
export type Trap = { name: string; aliases: string[]; reason: string };
export type Prompt = { id: string; text: string; scope: string; answers: Answer[]; traps: Trap[] };

export type CheckResult =
  | { status: "accepted"; name: string; tier: Tier; fact?: string }
  | { status: "suggest"; suggestion: string }
  | { status: "rejected"; reason?: string };

const UK_TO_US: [RegExp, string][] = [
  [/haem/g, "hem"], [/aemi/g, "emi"], [/anaesth/g, "anesth"], [/rrhoea/g, "rrhea"], [/oedema/g, "edema"],
  [/oesoph/g, "esoph"], [/tumour/g, "tumor"], [/mould/g, "mold"], [/faec/g, "fec"], [/caec/g, "cec"],
];

export function normalize(text: string): string {
  let s = text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/['’‘`]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim()
    .replace(/^(a|an|the) (?=.)/, "");
  for (const [from, to] of UK_TO_US) s = s.replace(from, to);
  return s;
}

/** Every normalized spelling that should count for a term. */
export function spellings(term: { name: string; aliases: string[] }): string[] {
  const out = new Set<string>();
  for (const raw of [term.name, ...term.aliases]) {
    const s = normalize(raw);
    out.add(s);
    // "Lyme" for "Lyme disease", "navicular" for "navicular bone"
    const short = s.replace(/ (disease|syndrome|bone|toxicosis)$/, "");
    out.add(short);
    if (s.endsWith(" toxicosis")) for (const w of ["toxicity", "poisoning", "intoxication", "ingestion"]) out.add(`${short} ${w}`);
  }
  return [...out];
}

/** Medical opposites that are only a letter or two apart. Never suggest one for the other. */
const OPPOSITES = [["hypo", "hyper"], ["tachy", "brady"], ["intra", "inter"], ["macro", "micro"], ["ectomy", "otomy"]];

export function areOpposites(a: string, b: string): boolean {
  return OPPOSITES.some(([x, y]) =>
    (a.includes(x) && b.includes(y) && !b.includes(x)) || (a.includes(y) && b.includes(x) && !b.includes(y)));
}

/** Edit distance where swapping two neighbouring letters costs one. */
export function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

const allowance = (length: number) => (length < 5 ? 0 : length < 9 ? 1 : 2);

/**
 * Exact spellings are accepted. Near misses are only ever suggested, never scored
 * silently. `knownTerms` holds spellings from every prompt: a correctly spelled term
 * that belongs elsewhere is a wrong answer, not a typo.
 */
export function checkAnswer(prompt: Prompt, raw: string, knownTerms: ReadonlySet<string>): CheckResult {
  const typed = normalize(raw);
  if (!typed) return { status: "rejected" };

  for (const a of prompt.answers) {
    if (spellings(a).includes(typed)) return { status: "accepted", name: a.name, tier: a.tier, fact: a.fact };
  }
  for (const t of prompt.traps) if (spellings(t).includes(typed)) return { status: "rejected", reason: t.reason };
  if (knownTerms.has(typed)) return { status: "rejected" };

  let best = Infinity;
  let matches = new Map<string, string>();
  for (const a of prompt.answers) for (const s of spellings(a)) {
    const max = allowance(Math.min(s.length, typed.length));
    if (!max || Math.abs(s.length - typed.length) > max || areOpposites(typed, s)) continue;
    const d = distance(typed, s);
    if (d > max || d > best) continue;
    if (d < best) { best = d; matches = new Map(); }
    if (!matches.has(a.name)) matches.set(a.name, s);
  }
  if (matches.size === 1) return { status: "suggest", suggestion: [...matches.values()][0] };
  if (matches.size > 1) return { status: "rejected", reason: "That is close to more than one answer. Check your spelling." };
  return { status: "rejected" };
}
