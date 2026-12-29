import { test } from "node:test";
import assert from "node:assert/strict";
import { issueUrl, reportKey, reportText, uniqueGuesses } from "../lib/report.ts";

const prompt = { id: "horse-colic", text: "A cause of colic in horses" };

test("a report holds the prompt, its id, the guess and the reason", () => {
  assert.equal(reportText(prompt, "sand & gravel", "  seen in \n Florida "),
    "Hoofbeats: “sand & gravel” should count\n\nPrompt: A cause of colic in horses\nPrompt id: horse-colic\nGuess: sand & gravel\nWhy: seen in Florida");
  assert.ok(!reportText(prompt, "sand", "  ").includes("Why:"));
});

test("the issue link survives awkward characters", () => {
  const guess = "50% dextrose & #1 + “é”?", url = new URL(issueUrl(prompt, guess, "a=b&title=x"));
  assert.equal(url.origin + url.pathname, "https://github.com/z-cran/hoofbeats/issues/new");
  assert.deepEqual([...url.searchParams.keys()], ["title", "body"]);
  assert.equal(url.searchParams.get("title"), `Should count: ${guess} (horse-colic)`);
  assert.equal(url.searchParams.get("body"), reportText(prompt, guess, "a=b&title=x"));
});

test("the same guess typed twice is one report, kept as first typed", () => {
  assert.deepEqual(uniqueGuesses(["Gas", "sand", "gas", " ", "???"]), ["Gas", "sand", "???"]);
  assert.equal(reportKey("a", "The Gas"), reportKey("a", "gas"));
});
