import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSources, tidyNote } from "../scripts/sources.ts";
import { sources } from "../content/sources.ts";

const urls = (markdown: string, id = "a-b") => parseSources(markdown).references.get(id)?.map((r) => r.url);
const W = "https://en.wikipedia.org/wiki/", M = "https://www.merckvetmanual.com/";

test("keeps opened pages and leaves out everything else", () => {
  const p = parseSources(`# Set 1 sources
Intro https://example.com/intro
## a-b
- ${W}Olm : quagga (10 years without food)
- Opened: ${W}Akita_(dog) ; ${W}Kea (quagga)
- Search: https://example.com/found
- Search-result summaries only (not opened) for its origin; https://doi.org/10.1/x (abstract) : calming
- https://example.com/skim was fetched but not read closely
- General knowledge: the rest
- PubMed title only: orf
- Merck pages on diuretics
## c-d
- General knowledge: all of it
## Note on reasons
See https://example.com/note`);
  assert.deepEqual(p.references.get("a-b"), [
    { site: "Wikipedia", title: "Olm", url: `${W}Olm`, note: "10 years without food" },
    { site: "Wikipedia", title: "Akita (dog)", url: `${W}Akita_(dog)` },
    { site: "Wikipedia", title: "Kea", url: `${W}Kea`, note: "Quagga fact" },
    { site: "Journal article", title: "Journal article", url: "https://doi.org/10.1/x", note: "Calming" },
  ]);
  assert.deepEqual(p.references.get("c-d"), []);
  assert.deepEqual([p.notOpened.length, p.noLink.length, p.unparsed.length], [2, 1, 2]);
});

test("reads the one-bullet-per-prompt layout", () => {
  const p = parseSources(`- a-b: Wikipedia List of cat breeds and List of dog breeds (raw text). Lykoi: Buckley (search extract, https://example.com/x). Kuri: ${W}Kuri_cattle for Lake Chad; horns are general knowledge.`);
  assert.deepEqual(p.references.get("a-b")!.map((r) => r.url), [`${W}List_of_cat_breeds`, `${W}List_of_dog_breeds`, `${W}Kuri_cattle`]);
  assert.equal(p.notOpened.length, 1);
});

test("expands the writers' shorthand", () => {
  assert.deepEqual(urls(`## a-b\n- Wikipedia: Hound, Myxomatosis (fact), Skunk (fetched, not read closely)`), [`${W}Hound`, `${W}Myxomatosis`]);
  assert.deepEqual(urls(`## a-b\n- ${M}x/abortion-in-cattle : list\n- .../abortion-in-sheep and .../abortion-in-goats : more`),
    ["cattle", "sheep", "goats"].map((s) => `${M}x/abortion-in-${s}`));
  assert.deepEqual(urls(`## a-b\n- ${M}fish/ pages bacterial-diseases-of-fish, viral-diseases-of-fish`), [`${M}fish/bacterial-diseases-of-fish`, `${M}fish/viral-diseases-of-fish`]);
  assert.deepEqual(urls(`## a-b\n- Merck topic lists: /nervous-system, /toxicology`), [`${M}nervous-system`, `${M}toxicology`]);
  assert.deepEqual(urls(`## a-b\n- PubMed abstract: 24950853 (Rangelia, name), 32551790`), ["https://pubmed.ncbi.nlm.nih.gov/24950853/", "https://pubmed.ncbi.nlm.nih.gov/32551790/"]);
});

test("a note shared by several pages is dropped, and working notes are not shown", () => {
  const p = parseSources(`## a-b\n- ${W}Hops : poison list, hops\n- ${W}Salt : poison list, hops`);
  assert.ok(p.references.get("a-b")!.every((r) => !r.note));
  for (const raw of [": topic list", " (raw text)", ": cross-check", " (first part of page)", ""]) assert.equal(tidyNote(raw), "");
  assert.equal(tidyNote(": safe foods, used for traps"), "Safe foods");
});

test("content/sources.ts holds clean links", () => {
  for (const [id, list] of Object.entries(sources)) {
    assert.equal(new Set(list.map((r) => r.url)).size, list.length, `${id} repeats a link`);
    for (const r of list) assert.ok(/^https?:\/\/[^\s<>"]+[^\s<>".,;:]$/.test(r.url) && r.title && r.site, `${id}: ${r.url}`);
  }
});
