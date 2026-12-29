"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { dayNumber, easternDate, EPOCH, isDate } from "@/lib/day";
import { isSet, loadSet, setForDay, setNumberOf } from "@/lib/catalog";
import { checkAnswer, termsIn, type Prompt } from "@/lib/match";
import { playerDays } from "@/lib/past";
import { load, loadHistory, loadLog, points, recordGame, store, type Mode } from "@/lib/progress";
import { cue } from "@/lib/sound";
import { ANSWER_MS, MAX_ANSWER_LENGTH, PREVIEW_MS, ROUNDS, TIERS, type Tier } from "@/lib/tiers";
import { ChallengeBanner } from "./Challenge";
import Mascot, { Burst, Clouds, Meadow, moodFor, type Mood } from "./Mascot";
import Menu from "./Menu";
import { Animal, Hoofprint, Sprite } from "./Pixel";
import Results from "./Results";
import { MuteButton } from "./SoundToggle";
import { HOOF } from "./sprites";

export type Puzzle = {
  /** The day being played. For a practice set, the date it was opened. */
  date: string; day: number; set: number; mode: Mode;
  prompts: Prompt[];
};
/** `tried` keeps rejected guesses on this device, for playtest notes. */
export type Result = { promptId: string; answer: string | null; tier: Tier | null; fact?: string; tried: string[] };
type Phase = "intro" | "preview" | "answering" | "feedback" | "done";
type Saved = { phase: Phase; results: Result[]; endsAt: number; tried: string[] };

const FRESH: Saved = { phase: "intro", results: [], endsAt: 0, tried: [] };
const saveKey = (p: Puzzle) => (p.mode === "practice" ? `hoofbeats:set:${p.set}` : `hoofbeats:day:${p.date}`);

/** `/` is today, `?day=2026-12-28` an earlier day and `?set=2` a set on its own. */
async function loadPuzzle(set: string | null, asked: string | null): Promise<{ puzzle: Puzzle; saved: Saved } | "missing" | "locked"> {
  const today = easternDate();
  const mode: Mode = set !== null ? "practice" : asked && asked !== today ? "past" : "daily";
  const date = mode === "past" ? asked! : today;
  if (mode === "past" && (!isDate(date) || date > today || date < EPOCH)) return "missing";
  const day = dayNumber(date);
  const puzzle: Puzzle = { date, day, set: set !== null ? Number(set) : setForDay(day), mode, prompts: [] };
  const saved = load(saveKey(puzzle), FRESH);
  // Adding sets can change which one falls on a day. A game already started keeps its own.
  if (saved.results.length) puzzle.set = setNumberOf(saved.results[0].promptId) ?? puzzle.set;
  if (!isSet(puzzle.set)) return "missing";
  if (mode === "past" && !saved.results.length && saved.phase === "intro" && playerDays().find((d) => d.date === date)?.spoilsToday) return "locked";
  return { puzzle: { ...puzzle, prompts: await loadSet(puzzle.set) }, saved };
}

export default function Game({ set, day = null, beat = null }: { set: string | null; day?: string | null; beat?: number | null }) {
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [failed, setFailed] = useState<"missing" | "locked" | "offline" | null>(null);
  const [game, setGame] = useState<Saved>(FRESH);
  const [history, setHistory] = useState<Record<string, number>>({});
  const [now, setNow] = useState(0);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  const update = useCallback((state: Saved) => {
    setGame(state);
    if (puzzle) store(saveKey(puzzle), state);
  }, [puzzle]);

  useEffect(() => {
    // Runs in the browser only: the date and saved progress are not known at build time.
    let current = true;
    setPuzzle(null);
    setFailed(null);
    loadLog(); // Collects games from before the log existed, before a replay can overwrite one.
    loadPuzzle(set, day).then((found) => {
      if (!current) return;
      if (typeof found === "string") return setFailed(found);
      setGame(found.saved);
      setHistory(loadHistory());
      setNow(Date.now());
      setPuzzle(found.puzzle);
    }, () => current && setFailed("offline"));
    return () => { current = false; };
  }, [set, day]);

  const terms = useMemo(() => termsIn(puzzle?.prompts ?? []), [puzzle]);
  const round = game.phase === "feedback" ? game.results.length - 1 : game.results.length;
  const prompt = puzzle?.prompts[round];
  const left = Math.max(0, game.endsAt - now);
  const expired = game.phase === "answering" && now >= game.endsAt;

  const finishRound = useCallback((r: Pick<Result, "answer" | "tier" | "fact">, tried: string[]) => {
    if (!prompt) return;
    setDraft(""); setNote(""); setSuggestion(null);
    cue(r.tier ? "accept" : "miss", r.tier ?? undefined);
    update({ phase: "feedback", results: [...game.results, { promptId: prompt.id, ...r, tried }], endsAt: 0, tried: [] });
  }, [game, prompt, update]);

  const submit = useCallback((text: string) => {
    if (!prompt) return;
    const typed = text.trim();
    const late = Date.now() >= game.endsAt;
    if (!typed) { if (late) finishRound({ answer: null, tier: null }, game.tried); return; }
    const r = checkAnswer(prompt, typed, terms);
    if (r.status === "accepted") return finishRound({ answer: r.name, tier: r.tier, fact: r.fact }, game.tried);
    if (r.status === "suggest") { cue("suggest"); setDraft(typed); setSuggestion(r.suggestion); return; }
    const tried = game.tried.includes(typed) ? game.tried : [...game.tried, typed];
    if (late) return finishRound({ answer: null, tier: null }, tried);
    cue("reject");
    update({ ...game, tried });
    setDraft("");
    setNote(r.reason ?? `“${typed}” is not on our list. Try another.`);
  }, [prompt, game, terms, finishRound, update]);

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

  const seconds = Math.ceil(left / 1000);
  useEffect(() => { if (game.phase === "answering" && seconds > 0 && seconds <= 5) cue("tick"); }, [game.phase, seconds]);

  const startRound = () => { cue("start"); const t = Date.now(); setNow(t); update({ ...game, phase: "preview", endsAt: t + PREVIEW_MS }); };
  const advance = () => {
    if (!puzzle) return;
    if (game.results.length < ROUNDS) return startRound();
    recordGame({ mode: puzzle.mode, date: puzzle.date, set: puzzle.set, results: game.results });
    setHistory(loadHistory());
    cue("finish");
    update({ ...game, phase: "done" });
  };

  if (failed === "offline") return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>The prompts didn’t load</h1><p>Check your connection, then try again. Your progress is saved.</p><p><button className="primary" onClick={() => location.reload()}>Try again</button></p></main>
  );
  if (failed === "locked") return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>Play today’s set first</h1><p>That day has the same prompts as today, so it opens once you finish.</p><p><Link className="button primary" href="/">Play today’s set</Link></p></main>
  );
  if (failed) return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>{set !== null ? `There is no set ${set}` : "That day isn’t available"}</h1><p><Link className="button primary" href="/">Play today’s set</Link></p></main>
  );
  if (!puzzle) return <main className="center"><Clouds /><Mascot mood="idle" /><p role="status">Loading prompts…</p></main>;
  const title = puzzle.mode === "practice" ? `Practice set ${puzzle.set}` : `Day ${puzzle.day}`;

  if (game.phase === "done") return (
    <Results puzzle={puzzle} title={title} results={game.results} history={history} beat={beat}
      onReplay={puzzle.mode !== "daily" ? () => setGame(FRESH) : undefined} />
  );

  if (game.phase === "intro") return (
    <main className="intro">
      <div className="sky" aria-hidden="true"><Clouds /><Mascot mood="idle" /><Meadow /></div>
      <div className="intro-copy">
        <h1>Hoofbeats</h1>
        <p className="lede">Most people think horses. You’re after zebras.</p>
        <p>Seven veterinary prompts, {ANSWER_MS / 1000} seconds each. Any correct answer scores, and the rarer it is, the farther you get from the herd.</p>
        {puzzle.mode === "past" && <p><b>This is a past day.</b> Your score is saved, but it won’t change your streak.</p>}
        {beat !== null && <ChallengeBanner beat={beat} mode={puzzle.mode} />}
        <button className="primary" onClick={startRound}>Start {title.toLowerCase()}</button>
        <details><summary>How scoring works</summary>
          <ul className="tiers">{Object.entries(TIERS).map(([id, t]) => (
            <li key={id}><Animal kind={id as Tier} /><b>{t.name}</b><span>{t.blurb}</span><b className="num">{t.points}</b></li>))}
          </ul>
          <p>Wrong guesses are free until time runs out. Your first accepted answer is final.</p>
        </details>
        <Menu />
        <p className="fine">Prototype. Answers have not been reviewed by a veterinarian. This is a game, not clinical guidance.</p>
      </div>
    </main>
  );

  const last = game.results.at(-1);
  const tier = last?.tier ? TIERS[last.tier] : null;
  const mood: Mood = game.phase === "feedback" ? moodFor(last?.tier ?? null)
    : game.phase === "preview" ? "idle" : suggestion ? "curious" : left <= 5000 ? "worried" : "alert";
  return (
    <main className="play">
      <div className="strip" role="img" aria-label={`Round ${round + 1} of ${ROUNDS}`}>
        {Array.from({ length: ROUNDS }, (_, i) => {
          const r = game.results[i];
          return <div key={i} className={`slot${i === round ? " current" : ""}${r ? " done" : ""}`}>
            {r ? <Animal kind={r.tier ?? "miss"} /> : <Hoofprint current={i === round} />}</div>;
        })}
      </div>
      <MuteButton />
      <header>
        <span><b>{title}</b><small aria-hidden="true">Round {round + 1} of {ROUNDS}</small></span>
        <div className={`perch ${game.phase === "feedback" ? `got-${last?.tier ?? "miss"}` : ""}`} aria-hidden="true">
          {game.phase === "feedback" && last?.tier && <Burst tier={last.tier} />}
          <Mascot mood={mood} />
        </div>
        <span><b className="num">{(points(game.results) * 10).toLocaleString("en-US")} m</b> <small>from the herd</small></span>
      </header>

      <section className="prompt card">
        <div className={`hooves is-${mood}`} aria-hidden="true"><Sprite grid={HOOF} /><Sprite grid={HOOF} /></div>
        <p className="scope">Name</p>
        <h1>{prompt?.text}</h1>
        <p className="scope">{prompt?.scope}</p>
      </section>

      {game.phase === "preview" && <p className="ready" role="status">Clock starts in <b className="num">{Math.max(1, Math.ceil(left / 1000))}</b></p>}

      {game.phase === "answering" && (
        <section className="answer">
          <div className={left <= 5000 ? "clock hot" : "clock"} role="timer" aria-label={`${Math.ceil(left / 1000)} seconds left`}>
            <span className="track"><i style={{ transform: `translateX(${(left / ANSWER_MS - 1) * 100}%)` }} /></span><b className="num">{Math.ceil(left / 1000)}</b>
          </div>
          {suggestion ? (
            <div className="suggest card" role="alertdialog" aria-label="Spelling suggestion">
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
        <section className={`feedback card tier-${last.tier ?? "miss"}`} aria-live="polite">
          <div className="stage" aria-hidden="true"><Animal kind={last.tier ?? "miss"} full /></div>
          <div>
            <h2>{tier ? tier.name : "No answer"}</h2>
            <p className="num gain">{tier ? `+${tier.points}` : "+0"}</p>
            {last.answer ? <p><b>{last.answer}.</b> {tier?.blurb}</p> : <p>Time ran out. The full list is shown after round {ROUNDS}.</p>}
            {last.fact && <p>{last.fact}</p>}
          </div>
          <button ref={next} className="primary" onClick={advance}>{game.results.length < ROUNDS ? "Next prompt" : "See results"}</button>
        </section>
      )}
      <Meadow><div className="herd">{game.results.map((r, i) => <Animal key={i} kind={r.tier ?? "miss"} full />)}</div></Meadow>
    </main>
  );
}
