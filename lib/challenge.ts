import { hasDay, type Mode } from "./progress.ts";
import { ROUNDS, TIERS } from "./tiers.ts";

/** Every total that seven rounds can add up to. */
const POSSIBLE = (() => {
  const each = [0, ...Object.values(TIERS).map((t) => t.points)];
  let totals = new Set([0]);
  for (let i = 0; i < ROUNDS; i++) totals = new Set([...totals].flatMap((t) => each.map((p) => t + p)));
  return totals;
})();

/** Links can be edited by hand. A score nobody could get is ignored, and the game plays as usual. */
export const validBeat = (beat: number | null) => (beat !== null && POSSIBLE.has(beat) ? beat : null);

type Played = { mode: Mode; date: string; set: number };
/** The set goes along with the day, because adding sets changes which one a day gets.
 * `home` is the address of the game page, with or without its slash or query. */
export function challengeUrl(home: string, { mode, date, set }: Played, score: number): string {
  const url = new URL(home);
  url.pathname = url.pathname.replace(/\/*(index\.html)?$/, "") + "/";
  url.hash = "";
  url.search = String(new URLSearchParams({ ...(hasDay(mode) ? { day: date, dayset: String(set) } : { set: String(set) }), beat: String(score) }));
  return url.href;
}

export function verdict(score: number, beat: number): { outcome: "win" | "tie" | "lose"; title: string; text: string } {
  const gap = Math.abs(score - beat), by = `${gap} points`;
  if (score > beat) return { outcome: "win", title: "You win!", text: `You beat your friend’s ${beat} by ${by}.` };
  if (score === beat) return { outcome: "tie", title: "It’s a tie!", text: `You both got ${score}. Same herd, same distance.` };
  return { outcome: "lose", title: gap <= 30 ? "So close!" : "Your friend wins this one", text: `They got ${beat}, ${by} ahead of you. Good run, though.` };
}
