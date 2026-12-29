"use client";
import { useEffect, useState } from "react";
import { streak } from "@/lib/day";
import { ROUNDS, TIER_IDS, TIERS, type Tier } from "@/lib/tiers";
import { points, type Puzzle, type Result } from "./Game";
import Hide from "./Hide";

type Lists = Record<string, { name: string; tier: Tier; fact?: string }[]>;
type Props = { puzzle: Puzzle; title: string; results: Result[]; history: Record<string, number>; onReplay?: () => void };

export default function Results({ puzzle, title, results, history, onReplay }: Props) {
  const [lists, setLists] = useState<Lists | null>(null);
  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState("");
  const score = points(results);
  const days = streak(history, puzzle.date);

  useEffect(() => {
    fetch(`/api/reveal?set=${puzzle.set}`).then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setLists).catch(() => setFailed(true));
  }, [puzzle.set]);

  const copy = async (text: string, done: string) => {
    try { await navigator.clipboard.writeText(text); setMessage(done); }
    catch { setMessage("Your browser blocked copying."); }
  };
  const share = `Hoofbeats ${title}\n${score}/${ROUNDS * 100} · ${(score * 10).toLocaleString("en-US")} m from the herd\n${results.map((r) => (r.tier ? TIERS[r.tier].emoji : "⬛")).join("")}`;
  const notes = [`Hoofbeats playtest notes, ${title} (set ${puzzle.set}), score ${score}`,
    ...results.map((r, i) => `${i + 1}. ${puzzle.prompts[i].text}\n   Scored: ${r.answer ?? "none"}${r.tier ? ` (${TIERS[r.tier].name})` : ""}\n   Not accepted: ${r.tried.join(", ") || "none"}`),
  ].join("\n");

  return (
    <main className="results">
      <div className="hero" aria-hidden="true">{results.map((r, i) => <Hide key={i} kind={r.tier ?? "miss"} seed={i} />)}</div>
      <section className="summary">
        <p>{title}</p>
        <h1><span className="num">{score}</span> points</h1>
        <p className="lede">You got {(score * 10).toLocaleString("en-US")} meters from the herd.</p>
        {!puzzle.practice && <p>{days}-day streak. New prompts at midnight Eastern.</p>}
        <div className="actions">
          <button className="primary" onClick={() => copy(share, "Result copied. It contains no answers.")}>Copy result</button>
          <button onClick={() => copy(notes, "Playtest notes copied. They include your answers.")}>Copy playtest notes</button>
          {onReplay && <button onClick={onReplay}>Play again</button>}
          <a className="button" href={puzzle.practice ? "/" : `/?set=${puzzle.set === 1 ? 2 : 1}`}>{puzzle.practice ? "Today’s set" : "Practice another set"}</a>
        </div>
        <p role="status" className="note">{message}</p>
      </section>

      <h2>Every answer</h2>
      {failed && <p>Couldn’t load the answer lists. Refresh to try again.</p>}
      {results.map((r, i) => (
        <details key={r.promptId} className="sheet">
          <summary><Hide kind={r.tier ?? "miss"} seed={i} />
            <span><small>{puzzle.prompts[i].text}</small><b>{r.answer ?? "No answer"}</b></span>
            <b className="num">{r.tier ? TIERS[r.tier].points : 0}</b></summary>
          {r.tried.length > 0 && <p>Not accepted: {r.tried.join(", ")}</p>}
          {lists && [...TIER_IDS].reverse().map((t) => {
            const found = lists[r.promptId].filter((a) => a.tier === t);
            return <div key={t} className="tier-row"><h3>{TIERS[t].name}</h3>
              <p>{found.map((a, n) => <span key={a.name}><span className={a.name === r.answer ? "yours" : undefined}>{a.name}</span>{n < found.length - 1 ? ", " : ""}</span>)}
                {found[0]?.fact && <em>{found[0].fact}</em>}</p></div>;
          })}
        </details>
      ))}
      <p className="fine">Prototype. Answers have not been reviewed by a veterinarian. This is a game, not clinical guidance.</p>
    </main>
  );
}
