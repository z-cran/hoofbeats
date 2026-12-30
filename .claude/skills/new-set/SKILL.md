---
name: new-set
description: Write, check and review new Hoofbeats question sets (content/set-N.ts). Use when asked to add or draft sets or prompts, or to fix gaps in an existing answer list.
---

# Writing Hoofbeats question sets

A player sees a prompt ("Name: a cause of high blood calcium in dogs"), has 45 seconds, and types one answer. Any correct answer scores, and rarer ones score more. Rejecting a correct answer is the worst failure. Accepting a wrong one is the second worst.

## Workflow

1. Take topics from [backlog.md](backlog.md). Check them against `content/index.json` so no prompt repeats or mostly overlaps an existing one.
2. Write each set to `content/set-N.ts`, numbered on from the last one. Never renumber or insert sets: days are assigned by number.
3. Keep reference notes in `content/notes/set-N.md` as you go.
4. Check one set at a time: `npm run check-set -- N`.
5. Get a blind review (below) from someone who did not write the set.
6. Give each prompt a topic in `lib/topics.ts`, then run `npm run catalog`, `npm run sources -- content/notes`, `npm test` and `npm run typecheck`.
7. Remove the used topics from the backlog.

For several sets, use one agent per two sets and separate agents for the review. Agents create only their own `set-N.ts` and `set-N.md`; steps 6 and 7 are done once, at the end. Unfinished sets in `content/` break the tests for everyone, so draft in a copy of `content/`, `lib/` and `scripts/`.

## Format

```ts
// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set23 = [
  prompt("prompt-id", "A thing to name", "One sentence on what counts.", `
h | Name | alias; alias | why it is in this tier
x | Name | alias | why it is wrong
`),
];
```

Seven prompts per set. Start with an approachable one and vary the subject from one to the next.

| Code | Tier | Typical count | Meaning |
|---|---|---|---|
| `h` | Horse 10 | 3-5 | What most people say first |
| `p` | Painted Horse 15 | exactly 1 | The "clever" answer everyone reaches for |
| `m` | Mule 30 | 10-20 | Solid working knowledge |
| `z` | Zebra 60 | 20-50 | Uncommon |
| `o` | Okapi 85 | 10-50 | Obscure but real |
| `q` | Quagga 100 | exactly 1 | Rare, delightful, and something a few players would really think of |
| `x` | trap | 2-5 | Tempting and definitely wrong for the scope as written |

Counts are typical, not limits. Tier by how readily players think of an answer, not by how rare the disease is.

## Rules

- **Completeness.** Include every valid answer a vet, tech or student could reasonably type. Work through body systems, mechanisms (DAMNIT-V), species, drug classes and regions. Include the general answer ("cancer", "toxin") as well as the specific ones. For bounded topics (breeds, bones, species, drugs) work from authoritative lists. For open-ended ones, use differential lists from more than one reference, and narrow the scope if completeness is unrealistic.
- **Wording.** For every entry, add each form a clinician might type: noun, adjective and process forms (granuloma, granulomatosis, granulomatous disease); pathogen, disease and lesion names (aspergillus, aspergillosis, fungal rhinitis); abbreviations, brand and scientific names, eponyms, lay terms and older names.
- **Accuracy.** Check references, not memory alone: Merck/MSD Veterinary Manual, university sites, peer-reviewed papers, FDA, WOAH, USDA, breed registries, taxonomic databases. Always check the Quagga fact, every trap, and anything you are not sure of. Leave out what you cannot support. If an answer is genuinely disputed, accept it when a standard reference does, and never make it a trap.
- **Aliases.** An alias must mean the same as its answer or be a clear instance of it. Leave out an abbreviation or brand that is ambiguous within the prompt. A generic word that fits several entries is its own answer or is left out. No spelling may belong to two entries. Do not collect different things under one answer to save space: the player is shown the answer's name, so someone who types trazodone must not be credited with acepromazine. Give each its own line, or use a general name that covers them all.
- **Reasons.** Every answer needs the fourth field: one plain sentence, about 6 to 16 words, that explains the tier and teaches something specific. No stock sentence repeated, no invented statistics or survey claims. The Quagga gets a one- or two-sentence fact.
- **Style.** US spelling, plain wording, no doses, no treatment advice. `text` finishes "Name ..." and starts with "A" or "An". Prompt ids are specific, kebab-case and unique across all sets. Never use `|`, `;`, a backtick or `${` inside a field.

Matching already ignores case, accents, punctuation, plurals, word order and a leading a/an/the. It maps common UK spellings to US and also accepts a listed name without its trailing disease, syndrome, bone or toxicosis. Do not spend aliases on those. It does not work the other way: if only "fatty liver" is listed, "fatty liver syndrome" is rejected, so list the longer form. `lib/match.ts` has the details.

## Notes file

```
# Set 23 sources

## prompt-id
- https://example.com/page : what it supported
- General knowledge: everything else
```

List only pages you opened, with full links. Say plainly which entries rest on general knowledge.

## Blind review

1. Before opening a set's answers, read only each prompt's text and scope: `npm run check-set -- N --prompts`. Write 60 or more answers that vets, techs and students might type, including awkward wording, abbreviations and lay terms.
2. Save them as lines of `prompt-id: answer; answer; answer` and run `npm run check-set -- N --try file.txt`. It lists what was rejected, only suggested, or caught by a trap.
3. For each one, decide whether it is valid for the scope. Fix the valid ones and add traps for tempting wrong ones.
4. Then read every entry as a skeptical specialist: right species, true aliases, defensible tier, a checked Quagga fact, and traps that are really wrong.
