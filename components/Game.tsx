"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { dayNumber, easternDate } from "@/lib/day";
import { getSet, KNOWN_TERMS, setForDay } from "@/lib/game";
import { checkAnswer, type Prompt } from "@/lib/match";
import { ANSWER_MS, MAX_ANSWER_LENGTH, PREVIEW_MS, ROUNDS, TIERS, type Tier } from "@/lib/tiers";
import Hide from "./Hide";
import Results from "./Results";

export type Puzzle = {
  date: string; day: number; set: number; practice: boolean;
  prompts: Prompt[];
};
/** `tried` keeps rejected guesses on this device, for playtest notes. */
export type Result = { promptId: string; answer: string | null; tier: Tier | null; fact?: string; tried: string[] };
type Phase = "intro" | "preview" | "answering" | "feedback" | "done";
type Saved = { phase: Phase; results: Result[]; endsAt: number; tried: string[] };

const FRESH: Saved = { phase: "intro", results: [], endsAt: 0, tried: [] };
const HISTORY = "hoofbeats:history";

export const points = (results: Result[]) => results.reduce((sum, r) => sum + (r.tier ? TIERS[r.tier].points : 0), 0);

function load<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback; } catch { return fallback; }
}
function store(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: play on without saving */ }
}

/** `set` picks a practice set. Null means today's set. */
function loadPuzzle(set: string | null): Puzzle | null {
  const date = easternDate(), day = dayNumber(date);
  const number = set === null ? setForDay(day) : Number(set);
  const prompts = getSet(number);
  return prompts ? { date, day, set: number, practice: set !== null, prompts } : null;
}

export default function Game({ set }: { set: string | null }) {
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [failed, setFailed] = useState(false);
  const [game, setGame] = useState<Saved>(FRESH);
  const [history, setHistory] = useState<Record<string, number>>({});
  const [now, setNow] = useState(0);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  const saveKey = puzzle && (puzzle.practice ? `hoofbeats:set:${puzzle.set}` : `hoofbeats:day:${puzzle.date}`);
  const update = useCallback((state: Saved) => {
    setGame(state);
    if (saveKey) store(saveKey, state);
  }, [saveKey]);

  useEffect(() => {
    // Runs in the browser only: the date and saved progress are not known at build time.
    const p = loadPuzzle(set);
    if (!p) return setFailed(true);
    setGame(load(p.practice ? `hoofbeats:set:${p.set}` : `hoofbeats:day:${p.date}`, FRESH));
    setHistory(load(HISTORY, {}));
    setNow(Date.now());
    setPuzzle(p);
  }, [set]);

  const round = game.phase === "feedback" ? game.results.length - 1 : game.results.length;
  const prompt = puzzle?.prompts[round];
  const left = Math.max(0, game.endsAt - now);
  const expired = game.phase === "answering" && now >= game.endsAt;

  const finishRound = useCallback((r: Pick<Result, "answer" | "tier" | "fact">, tried: string[]) => {
    if (!prompt) return;
    setDraft(""); setNote(""); setSuggestion(null);
    update({ phase: "feedback", results: [...game.results, { promptId: prompt.id, ...r, tried }], endsAt: 0, tried: [] });
  }, [game, prompt, update]);

  const submit = useCallback((text: string) => {
    if (!prompt) return;
    const typed = text.trim();
    const late = Date.now() >= game.endsAt;
    if (!typed) { if (late) finishRound({ answer: null, tier: null }, game.tried); return; }
    const r = checkAnswer(prompt, typed, KNOWN_TERMS);
    if (r.status === "accepted") return finishRound({ answer: r.name, tier: r.tier, fact: r.fact }, game.tried);
    if (r.status === "suggest") { setDraft(typed); setSuggestion(r.suggestion); return; }
    const tried = game.tried.includes(typed) ? game.tried : [...game.tried, typed];
    if (late) return finishRound({ answer: null, tier: null }, tried);
    update({ ...game, tried });
    setDraft("");
    setNote(r.reason ?? `“${typed}” is not on our list. Try another.`);
  }, [prompt, game, finishRound, update]);

  // The clock runs on wall time, so a refresh cannot buy extra seconds.
  const running = game.phase === "preview" || game.phase === "answering";
  useEffect(() => {
    if (!puzzle || !running) return;
    const timer = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(timer);
  }, [puzzle, running]);
  useEffect(() => {
    if (game.phase === "preview" && now >= game.endsAt) update({ ...game, phase: "answering", endsAt: game.endsAt + ANSWER_MS });
  }, [game, now, update]);
  useEffect(() => {
    // At zero, submit what is in the box. A pending suggestion waits for the player.
    if (expired && !suggestion) submit(draft);
  }, [expired, suggestion, draft, submit]);

  useEffect(() => {
    if (game.phase === "answering" && !suggestion) input.current?.focus();
    if (game.phase === "feedback") next.current?.focus();
  }, [game.phase, suggestion]);

  const startRound = () => { const t = Date.now(); setNow(t); update({ ...game, phase: "preview", endsAt: t + PREVIEW_MS }); };
  const advance = () => {
    if (!puzzle) return;
    if (game.results.length < ROUNDS) return startRound();
    if (!puzzle.practice) {
      const updated = { ...load<Record<string, number>>(HISTORY, {}), [puzzle.date]: points(game.results) };
      store(HISTORY, updated); setHistory(updated);
    }
    update({ ...game, phase: "done" });
  };

  if (failed) return (
    <main className="center"><h1>There is no set {set}</h1><p><Link href="/">Play today’s set</Link></p></main>
  );
  if (!puzzle) return <main className="center"><p role="status">Loading today’s prompts…</p></main>;
  const title = puzzle.practice ? `Practice set ${puzzle.set}` : `Day ${puzzle.day}`;

  if (game.phase === "done") return (
    <Results puzzle={puzzle} title={title} results={game.results} history={history}
      onReplay={puzzle.practice ? () => update(FRESH) : undefined} />
  );

  if (game.phase === "intro") return (
    <main className="intro">
      <div className="hero" aria-hidden="true">
        {(["horse", "painted", "mule", "zebra", "okapi", "quagga", "zebra"] as Tier[]).map((k, i) => <Hide key={i} kind={k} seed={i} />)}
      </div>
      <div className="intro-copy">
        <h1>Hoofbeats</h1>
        <p className="lede">Most people think horses. You’re after zebras.</p>
        <p>Seven veterinary prompts, {ANSWER_MS / 1000} seconds each. Any correct answer scores, and the rarer it is, the farther you get from the herd.</p>
        <button className="primary" onClick={startRound}>Start {title.toLowerCase()}</button>
        <details><summary>How scoring works</summary>
          <ul className="tiers">{Object.entries(TIERS).map(([id, t]) => (
            <li key={id}><Hide kind={id as Tier} seed={2} /><b>{t.name}</b><span>{t.blurb}</span><b className="num">{t.points}</b></li>))}
          </ul>
          <p>Wrong guesses are free until time runs out. Your first accepted answer is final.</p>
        </details>
        <p className="fine">Prototype. Answers have not been reviewed by a veterinarian. This is a game, not clinical guidance.</p>
      </div>
    </main>
  );

  const last = game.results.at(-1);
  const tier = last?.tier ? TIERS[last.tier] : null;
  return (
    <main className="play">
      <header>
        <span>{title}</span>
        <span className="num">{(points(game.results) * 10).toLocaleString("en-US")} m from the herd</span>
      </header>
      <div className="strip" role="img" aria-label={`Round ${round + 1} of ${ROUNDS}`}>
        {Array.from({ length: ROUNDS }, (_, i) => {
          const r = game.results[i];
          return <div key={i} className={i === round ? "slot current" : "slot"}>
            <Hide kind={r ? r.tier ?? "miss" : "empty"} seed={i} /></div>;
        })}
      </div>

      <section className="prompt">
        <p className="scope">Name</p>
        <h1>{prompt?.text}</h1>
        <p className="scope">{prompt?.scope}</p>
      </section>

      {game.phase === "preview" && <p className="ready" role="status">Clock starts in <b className="num">{Math.max(1, Math.ceil(left / 1000))}</b></p>}

      {game.phase === "answering" && (
        <section className="answer">
          <div className={left <= 5000 ? "clock hot" : "clock"} role="timer" aria-label={`${Math.ceil(left / 1000)} seconds left`}>
            <i style={{ transform: `scaleX(${left / ANSWER_MS})` }} /><b className="num">{Math.ceil(left / 1000)}</b>
          </div>
          {suggestion ? (
            <div className="suggest" role="alertdialog" aria-label="Spelling suggestion">
              <p>You typed “{draft}”. Did you mean <b>{suggestion}</b>?</p>
              <button className="primary" autoFocus onClick={() => { const s = suggestion; setSuggestion(null); submit(s); }}>Yes, submit it</button>
              {expired
                ? <button onClick={() => finishRound({ answer: null, tier: null }, [...game.tried, draft.trim()])}>No, take zero</button>
                : <button onClick={() => { update({ ...game, tried: [...game.tried, draft.trim()] }); setSuggestion(null); setDraft(""); }}>No, try another</button>}
            </div>
          ) : (
            <form onSubmit={(e: FormEvent) => { e.preventDefault(); submit(draft); }}>
              <label htmlFor="answer" className="sr">Your answer</label>
              <input id="answer" ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX_ANSWER_LENGTH}
                readOnly={expired} placeholder="Type one answer" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="send" />
              <button className="primary" disabled={!draft.trim()}>Submit</button>
            </form>
          )}
          <p className="note" role="status">{note}</p>
        </section>
      )}

      {game.phase === "feedback" && last && (
        <section className="feedback" aria-live="polite">
          <Hide kind={last.tier ?? "miss"} seed={round} />
          <div>
            <h2>{tier ? tier.name : "No answer"}</h2>
            <p className="num gain">{tier ? `+${tier.points}` : "+0"}</p>
            {last.answer ? <p><b>{last.answer}.</b> {tier?.blurb}</p> : <p>Time ran out. The full list is shown after round {ROUNDS}.</p>}
            {last.fact && <p>{last.fact}</p>}
          </div>
          <button ref={next} className="primary" onClick={advance}>{game.results.length < ROUNDS ? "Next prompt" : "See results"}</button>
        </section>
      )}
    </main>
  );
}
