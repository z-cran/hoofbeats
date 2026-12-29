import type { Puzzle } from "./Game";
/** On the intro, when someone followed a challenge link. */
export function ChallengeBanner({ beat }: { beat: number }) { return <p>Score to beat: <b className="num">{beat}</b></p>; }
/** On the results: whether they won, and a button to challenge someone else. */
export function ChallengeResult(_: { puzzle: Puzzle; score: number; beat: number | null }) { return null; }
