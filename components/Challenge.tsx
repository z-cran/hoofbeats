"use client";
import { useState } from "react";
import { challengeUrl, validBeat, verdict } from "@/lib/challenge";
import { hasDay, type Mode } from "@/lib/progress";
import s from "./Challenge.module.css";
import type { Puzzle } from "./Game";
import { Sprite } from "./Pixel";
import { HEART, STAR } from "./sprites";

const HONOR = "Friendly scores, on the honor system.";

/** On the intro, when someone followed a challenge link. */
export function ChallengeBanner({ beat, mode }: { beat: number; mode?: Mode }) {
  if (validBeat(beat) === null) return null;
  return (
    <section className={`card ${s.banner}`} aria-label="Challenge from a friend">
      <Sprite grid={STAR} />
      <div>
        <h2>A friend challenged you</h2>
        <p>Score to beat: <b className="num">{beat}</b></p>
        <p className={s.small}>You both get the same seven prompts.{mode === "past" && " This is a past day, so it won’t change your streak."}</p>
      </div>
      <Sprite grid={STAR} />
    </section>
  );
}

/** On the results, near the score: whether they beat their friend. */
export function ChallengeOutcome({ puzzle, score, beat }: { puzzle: Puzzle; score: number; beat: number | null }) {
  const target = validBeat(beat);
  if (target === null) return null;
  const { outcome, title, text } = verdict(score, target);
  return (
    <section className={`card ${s.outcome} ${s[outcome]}`} aria-label="Challenge result">
      <div className={s.title}><Sprite grid={outcome === "win" ? STAR : HEART} /><h2>{title}</h2><Sprite grid={outcome === "win" ? STAR : HEART} /></div>
      <p>{text}</p>
      <Send puzzle={puzzle} score={score} label="Send a challenge back" />
      <p className={s.small}>{HONOR}</p>
    </section>
  );
}

/** On the results, for anyone who did not arrive by a challenge link. */
export function ChallengeResult({ puzzle, score, beat }: { puzzle: Puzzle; score: number; beat: number | null }) {
  if (validBeat(beat) !== null) return null;
  return (
    <section className={`card ${s.invite}`} aria-label="Challenge a friend">
      <div className={s.title}><Sprite grid={HEART} /><h2>Challenge a friend</h2><Sprite grid={HEART} /></div>
      <p>Send a link to these seven prompts with your {score} to beat. It gives away no answers.</p>
      <Send puzzle={puzzle} score={score} label="Send a challenge" />
    </section>
  );
}

function Send({ puzzle, score, label }: { puzzle: Puzzle; score: number; label: string }) {
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const send = async () => {
    // Results are only shown on the game page, so its address already includes the base path.
    const url = challengeUrl(location.href, puzzle, score);
    const text = `I got ${score} on Hoofbeats${hasDay(puzzle.mode) ? ` Day ${puzzle.day}` : ""}. Can you beat it?`;
    setMessage(""); setLink("");
    if (navigator.share) {
      try { return await navigator.share({ text, url }); }
      catch (e) { if ((e as Error)?.name === "AbortError") return; /* closed the share sheet; otherwise copy */ }
    }
    try { await navigator.clipboard.writeText(`${text}\n${url}`); setMessage("Challenge link copied. Paste it to a friend."); }
    catch { setMessage("Your browser blocked copying. Copy this link instead:"); setLink(url); }
  };
  return (
    <div className={s.send}>
      <button onClick={send}>{label}</button>
      <p role="status" className={s.status}>{message}</p>
      {link && <input readOnly value={link} aria-label="Challenge link" onFocus={(e) => e.target.select()} />}
    </div>
  );
}
