"use client";
import Link from "next/link";
import { useState } from "react";
import { streak } from "@/lib/day";
import { points } from "@/lib/progress";
import { ROUNDS, TIER_IDS, TIERS } from "@/lib/tiers";
import { ChallengeOutcome, ChallengeResult } from "./Challenge";
import type { Puzzle, Result } from "./Game";
import Mascot, { Clouds, Confetti, Meadow, type Mood } from "./Mascot";
import Menu from "./Menu";
import NewUnlocks from "./NewUnlocks";
import { Animal } from "./Pixel";
import ReportGuess from "./ReportGuess";
import Sources from "./Sources";

type Props = { puzzle: Puzzle; title: string; results: Result[]; history: Record<string, number>; beat: number | null; onReplay?: () => void; onShuffle?: () => void };

export default function Results({ puzzle, title, results, history, beat, onReplay, onShuffle }: Props) {
  const [message, setMessage] = useState("");
  const score = points(results);
  // Sets can be edited after a game is played, so match by id. A prompt that is gone keeps only the score.
  const prompts = results.map((r) => puzzle.prompts.find((p) => p.id === r.promptId));
  const days = streak(history, puzzle.date);

  const copy = async (text: string, done: string) => {
    try { await navigator.clipboard.writeText(text); setMessage(done); }
    catch { setMessage("Your browser blocked copying."); }
  };
  const share = `Hoofbeats ${title}\n${score}/${ROUNDS * 100} · ${(score * 10).toLocaleString("en-US")} m from the herd\n${results.map((r) => (r.tier ? TIERS[r.tier].emoji : "⬛")).join("")}`;
  const notes = [`Hoofbeats playtest notes, ${title} (set ${puzzle.set}), score ${score}`,
    ...results.map((r, i) => `${i + 1}. ${prompts[i]?.text ?? r.promptId}\n   Scored: ${r.answer ?? "none"}${r.tier ? ` (${TIERS[r.tier].name})` : ""}\n   Not accepted: ${r.tried.join(", ") || "none"}`),
  ].join("\n");

  const mood: Mood = score >= 400 ? "wow" : score >= 150 ? "cheer" : score > 0 ? "happy" : "console";
  // Repeated so the parade can loop without a gap on wide screens.
  const parade = Array.from({ length: 6 }, (_, copy) => results.map((r, i) => <Animal key={`${copy}-${i}`} kind={r.tier ?? "miss"} full />));

  return (
    <main className="results">
      <div className="sky" aria-hidden="true">
        <Clouds />{score > 0 && <Confetti />}
        <Mascot mood={mood} hat={score > 0} />
        <Meadow><div className="parade">{parade.map((animals, i) => <div key={i}>{animals}</div>)}</div></Meadow>
      </div>
      <section className="summary">
        <p className="kicker">{title}</p>
        <h1><span className="num">{score}</span> points</h1>
        <p className="lede">You got {(score * 10).toLocaleString("en-US")} meters from the herd.</p>
        <ChallengeOutcome puzzle={puzzle} score={score} beat={beat} />
        {puzzle.mode === "daily" && <p>{days}-day streak. New prompts at midnight Eastern.</p>}
        {puzzle.mode === "past" && <p>This is a past day, so your streak stays the same.</p>}
        {puzzle.mode === "shuffle" && <p>This was a shuffled set, so your streak stays the same.</p>}
        <div className="actions">
          <button className="primary" onClick={() => copy(share, "Result copied. It contains no answers.")}>Copy result</button>
          <button onClick={() => copy(notes, "Playtest notes copied. They include your answers.")}>Copy playtest notes</button>
          {onReplay && <button onClick={onReplay}>Play again</button>}
          {onShuffle ? <button onClick={onShuffle}>Shuffle again</button> : <Link className="button" href="/?shuffle=1">Shuffle</Link>}
          <Link className="button" href="/past">Play a past day</Link>
          {puzzle.mode !== "daily" && <Link className="button" href="/">Today’s set</Link>}
        </div>
        <p role="status" className="note">{message}</p>
        <NewUnlocks puzzle={puzzle} />
        <ChallengeResult puzzle={puzzle} score={score} beat={beat} />
      </section>

      <h2 className="striped">Every answer</h2>
      <p className="tier-note">Tiers are our estimate of how readily people think of an answer, not how common or serious it is.</p>
      {results.map((r, i) => (
        <details key={r.promptId} className="sheet card">
          <summary><Animal kind={r.tier ?? "miss"} />
            <span><small>{prompts[i]?.text ?? "This prompt has since changed"}</small><b>{r.answer ?? "No answer"}</b></span>
            <b className="num">{r.tier ? TIERS[r.tier].points : 0}</b></summary>
          {prompts[i] && <ReportGuess prompt={prompts[i]} tried={r.tried} />}
          {prompts[i] && [...TIER_IDS].reverse().map((t) => {
            const found = prompts[i]!.answers.filter((a) => a.tier === t);
            return <div key={t} className="tier-row"><h3><Animal kind={t} />{TIERS[t].name}</h3>
              <ul className={found.some((a) => a.fact) ? "why" : "names"}>{found.map((a) => (
                <li key={a.name}><b className={a.name === r.answer ? "yours" : undefined}>{a.name}</b>{a.fact && <span>{a.fact}</span>}</li>))}
              </ul></div>;
          })}
          <Sources promptId={r.promptId} />
        </details>
      ))}
      <Menu shuffle={!onShuffle} />
      <p className="fine">Prototype. Answers have not been reviewed by a veterinarian. This is a game, not clinical guidance.</p>
    </main>
  );
}
