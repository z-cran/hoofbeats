import { test } from "node:test";
import assert from "node:assert/strict";
import { gems, index, SETS } from "../scripts/all-sets.ts";
import { couldBeSetFor, loadSet, PROMPT_IDS, SET_COUNT, setForDay, setNumberOf, setOfResults } from "../lib/catalog.ts";
import { GEMS } from "../lib/gems.ts";
import { areOpposites, checkAnswer, distance, normalize, spellings, termsIn } from "../lib/match.ts";
import { prompt } from "../content/parse.ts";
import { dayNumber, easternDate, streak } from "../lib/day.ts";
import { ROUNDS, TIER_IDS } from "../lib/tiers.ts";

const check = (id: string, answer: string) => {
  const set = SETS.find((prompts) => prompts.some((p) => p.id === id))!;
  return checkAnswer(set.find((p) => p.id === id)!, answer, termsIn(set));
};

test("the catalog is up to date (run npm run catalog)", async () => {
  assert.deepEqual(PROMPT_IDS, index.flat());
  assert.equal(SET_COUNT, SETS.length);
  assert.deepEqual(GEMS, gems);
  assert.equal(setNumberOf(SETS[1][0].id), 2);
  assert.equal(setNumberOf("gone"), undefined);
  assert.deepEqual((await loadSet(2)).map((p) => p.id), index[1]);
});

test("every set has seven prompts with unique ids", () => {
  for (const set of SETS) assert.equal(set.length, ROUNDS);
  const ids = SETS.flat().map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
});

for (const p of SETS.flat()) {
  test(`content: ${p.id}`, () => {
    for (const tier of TIER_IDS) assert.ok(p.answers.some((a) => a.tier === tier), `no ${tier} answer`);
    const gems = p.answers.filter((a) => a.tier === "quagga");
    assert.equal(gems.length, 1);
    assert.ok(gems[0].fact);
    const owner = new Map<string, string>();
    for (const term of [...p.answers, ...p.traps]) for (const s of spellings(term)) {
      assert.ok(s, `empty spelling for ${term.name}`);
      assert.ok(!owner.has(s) || owner.get(s) === term.name, `"${s}" belongs to ${owner.get(s)} and ${term.name}`);
      owner.set(s, term.name);
    }
  });
}

test("accepts aliases, UK spelling, punctuation and case", () => {
  for (const [id, typed, name] of [
    ["dog-hypercalcemia", "  ADDISON’S ", "Addison's disease"],
    ["dog-tick-borne", "lyme", "Lyme disease"],
    ["cattle-infectious", "bovine viral diarrhoea", "Bovine viral diarrhea"],
    ["seizure-cause", "hypoglycaemia", "Hypoglycemia"],
    ["suture-pattern", "Bühner", "Buhner"],
    ["seizure-cause", "xylitol poisoning", "Xylitol toxicosis"],
  ]) {
    const r = check(id, typed);
    assert.equal(r.status === "accepted" && r.name, name, typed);
  }
});

test("typos are suggested, never scored", () => {
  assert.deepEqual(check("dog-hypercalcemia", "lymphmoa"), { status: "suggest", suggestion: "Lymphoma" });
  assert.deepEqual(check("ruminant", "girafe"), { status: "suggest", suggestion: "Giraffe" });
});

test("the vet's rejected answers now count", () => {
  for (const [typed, name] of [["granulomatosis", "Granulomatous disease"], ["osteolytic sarcoma", "Osteosarcoma"]]) {
    const r = check("dog-hypercalcemia", typed);
    assert.equal(r.status === "accepted" && r.name, name);
  }
});

test("word order and plurals do not matter", () => {
  for (const [id, typed] of [["dog-hypercalcemia", "carcinoma of the anal sac"], ["dog-hypercalcemia", "lymphomas"], ["horse-colic", "impaction of the large colon"], ["horse-colic", "inguinal hernias"]]) {
    assert.notEqual(check(id, typed).status, "rejected", typed);
  }
});

// Made-up prompt, so matching rules are tested apart from the real answer lists.
const sample = prompt("sample", "A sample", "For tests.", `
h | Hypoglycemia |
z | Granulomatous disease |
z | Left dorsal displacement |
z | Right dorsal displacement |
x | Syncope | | Not a seizure.
`);
const checkSample = (answer: string) => checkAnswer(sample, answer, new Set());

test("a different ending on the same root is suggested, not rejected", () => {
  assert.deepEqual(checkSample("granulomatosis"), { status: "suggest", suggestion: "granulomatous" });
  assert.equal(checkSample("displacement of the colon").status, "rejected"); // two answers fit
});

test("medical opposites are never suggested for each other", () => {
  assert.ok(areOpposites("hyperglycemia", "hypoglycemia"));
  assert.equal(checkSample("hyperglycemia").status, "rejected");
  assert.equal(checkSample("hypoglycemai").status, "suggest");
  assert.equal(check("dog-hypercalcemia", "hypoparathyroidism").status, "rejected");
});

// Another made-up prompt, for word order, plurals and UK spelling.
const words = prompt("words", "Words", "For tests.", `
h | Vitamin A | A |
h | Vitamin D | D |
m | Sulfonamides | sulfa |
z | Right-to-left shunt | |
z | Rat kangaroo | |
z | Primary ciliary dyskinesia | ciliary dyskinesia |
o | Leucocytozoon | |
x | Kangaroo rat | | A rodent.
`);
const checkWords = (answer: string) => checkAnswer(words, answer, new Set());
const named = (answer: string) => { const r = checkWords(answer); return r.status === "accepted" ? r.name : r.status; };

test("filler words are not an answer, and the letter in a name counts", () => {
  for (const text of ["the", "of", "and", "vitamin", "vitamins"]) assert.equal(named(text), "rejected", text);
  for (const text of ["a", "vitamin a", "Vitamin A"]) assert.equal(named(text), "Vitamin A", text);
});

test("left to right is not right to left", () => {
  assert.equal(named("left to right shunt"), "rejected");
  assert.equal(named("left-to-right shunts"), "rejected");
  assert.equal(named("shunt, right to left"), "Right-to-left shunt");
});

test("plurals and word order never turn a trap into an answer", () => {
  for (const text of ["kangaroo rat", "kangaroo rats"]) assert.deepEqual(checkWords(text), { status: "rejected", reason: "A rodent." });
  for (const text of ["rat kangaroo", "rat-kangaroos"]) assert.equal(named(text), "Rat kangaroo");
});

test("an opposite is not suggested through a shorter alias", () => {
  assert.equal(named("secondary ciliary dyskinesia"), "rejected");
  assert.ok(areOpposites("gastrotomy", "gastrostomy"));
});

test("UK spellings count, and suggestions keep the listed spelling", () => {
  assert.equal(named("sulpha"), "Sulfonamides");
  for (const [uk, us] of [["oestrogen", "estrogen"], ["bovine leucosis", "bovine leukosis"], ["foetus", "fetus"], ["dyspnoea", "dyspnea"], ["African Greys", "african grays"]])
    assert.equal(normalize(uk), normalize(us));
  assert.deepEqual(checkWords("leucocytozon"), { status: "suggest", suggestion: "Leucocytozoon" });
});

test("a saved game finds its set even if some prompts are gone, and links cannot open upcoming sets", () => {
  assert.equal(setOfResults([{ promptId: "gone" }, { promptId: SETS[2][4].id }]), 3);
  assert.equal(setOfResults([{ promptId: "gone" }]), undefined);
  assert.ok(couldBeSetFor(2, 2) && couldBeSetFor(3, 1) && couldBeSetFor(3, 3)); // day 3 was set 1 while there were two sets
  assert.ok(!couldBeSetFor(2, 9) && !couldBeSetFor(3, 0));
});

test("traps explain themselves; blanks and nonsense are rejected", () => {
  const r = check("ruminant", "llama");
  assert.ok(r.status === "rejected" && r.reason?.includes("pseudoruminants"));
  assert.deepEqual(check("ruminant", "  !! "), { status: "rejected" });
  assert.deepEqual(check("ruminant", "toaster"), { status: "rejected" });
});

test("a real term from another prompt is not treated as a typo", () => {
  // Medetomidine and detomidine are different drugs two letters apart.
  const r = check("sedation-anesthesia-drug", "detomidine");
  assert.equal(r.status === "accepted" && r.name, "Detomidine");
  assert.equal(check("suture-pattern", "senn").status, "rejected");
});

test("helpers", () => {
  assert.equal(distance("lymphmoa", "lymphoma"), 1);
  assert.equal(normalize("The Père David's Deer"), "pere davids deer");
});

test("days change at midnight Eastern and cycle through sets", () => {
  assert.equal(easternDate(new Date("2026-12-29T04:59:00Z")), "2026-12-28");
  assert.equal(easternDate(new Date("2026-12-29T05:00:00Z")), "2026-12-29");
  assert.equal(dayNumber("2026-12-28"), 1);
  assert.equal(dayNumber("2027-01-01"), 5);
  assert.deepEqual([1, 2, SET_COUNT, SET_COUNT + 1].map(setForDay), [1, 2, SET_COUNT, 1]);
});

test("streaks survive until the next day is missed", () => {
  const played = { "2026-12-28": 200, "2026-12-29": 0 };
  assert.equal(streak(played, "2026-12-29"), 2);
  assert.equal(streak(played, "2026-12-30"), 2);
  assert.equal(streak(played, "2026-12-31"), 0);
});
