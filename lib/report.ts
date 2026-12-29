import { normalize, type Prompt } from "./match.ts";
import { load, store } from "./progress.ts";

/** What the player did with a report. We cannot know whether it was sent in the end. */
export type Reported = "shared" | "github" | "copied";
export const MAX_REASON_LENGTH = 200;
const KEY = "hoofbeats:reported", ISSUES = "https://github.com/z-cran/hoofbeats/issues/new";

const same = (guess: string) => normalize(guess) || guess.trim().toLowerCase();
export const reportKey = (promptId: string, guess: string) => `${promptId}:${same(guess)}`;
export const loadReported = () => load<Record<string, Reported>>(KEY, {});
export function markReported(promptId: string, guess: string, how: Reported) {
  const all = { ...loadReported(), [reportKey(promptId, guess)]: how };
  store(KEY, all);
  return all;
}

/** Rejected guesses, once each: "Gas" and "gas" are the same report. */
export function uniqueGuesses(tried: string[]): string[] {
  const first = new Map<string, string>();
  for (const t of tried) if (t.trim() && !first.has(same(t))) first.set(same(t), t.trim());
  return [...first.values()];
}

export function reportText(prompt: Pick<Prompt, "id" | "text">, guess: string, reason = ""): string {
  const why = reason.trim().replace(/\s+/g, " ").slice(0, MAX_REASON_LENGTH);
  return [`Hoofbeats: “${guess}” should count`, "", `Prompt: ${prompt.text}`, `Prompt id: ${prompt.id}`, `Guess: ${guess}`, ...(why ? [`Why: ${why}`] : [])].join("\n");
}

/** Opens GitHub's new issue page, filled in. Nothing is posted until the player submits it there. */
export function issueUrl(prompt: Pick<Prompt, "id" | "text">, guess: string, reason = ""): string {
  const title = `Should count: ${guess} (${prompt.id})`;
  return `${ISSUES}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(reportText(prompt, guess, reason))}`;
}
