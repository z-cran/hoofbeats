"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { dayNumber, easternDate, EPOCH, isDate } from "@/lib/day";
import { couldBeSetFor, isSet, loadSet, setForDay, setOfResults } from "@/lib/catalog";
import { checkAnswer, termsIn, type Prompt } from "@/lib/match";
import { spoilsToday } from "@/lib/past";
import { hasDay, load, loadHistory, loadLog, points, recordGame, store, type Mode } from "@/lib/progress";
import { dealSet } from "@/lib/shuffle";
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
  /** The day being played. For a practice or shuffled set, the date it was opened. */
  date: string; day: number; set: number; mode: Mode;
  /** Shuffle only: the player has finished every set it could offer, so this is one they know. */
  repeat?: boolean;
  prompts: Prompt[];
};
/** `tried` keeps rejected guesses on this device, for playtest notes. */
export type Result = { promptId: string; answer: string | null; tier: Tier | null; fact?: string; tried: string[] };
type Phase = "intro" | "preview" | "answering" | "feedback" | "done";
/** `recorded`: already in the player's log, which happens as soon as the last round ends.
 * `set`: the set shuffle dealt, kept until the results can tell. */
type Saved = { phase: Phase; results: Result[]; endsAt: number; tried: string[]; recorded?: boolean; set?: number };

const FRESH: Saved = { phase: "intro", results: [], endsAt: 0, tried: [] };
/** Ignore presses this soon after focus moves to a button: they were meant for the answer box. */
const SETTLE_MS = 600;
const saveKey = (p: Pick<Puzzle, "mode" | "set" | "date">) =>
  p.mode === "shuffle" ? "hoofbeats:shuffle" : hasDay(p.mode) ? `hoofbeats:day:${p.date}` : `hoofbeats:set:${p.set}`;

const readRaw = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };

/** `/` is today, `?day=2026-12-28` an earlier day and `?set=2` a set on its own.
 * A challenge link adds `dayset`, the set the sender had that day. */
async function loadPuzzle(set: string | null, asked: string | null, dayset: number | null): Promise<{ puzzle: Puzzle; saved: Saved } | "missing" | "locked"> {
  const today = easternDate();
  const mode: Mode = set !== null ? "practice" : asked && asked !== today ? "past" : "daily";
  const date = mode === "past" ? asked! : today;
  if (mode === "past" && (!isDate(date) || date > today || date < EPOCH)) return "missing";
  const day = dayNumber(date);
  const puzzle: Puzzle = { date, day, set: set !== null ? Number(set) : setForDay(day), mode, prompts: [] };
  const saved = load(saveKey(puzzle), FRESH);
  // Adding sets can change which one falls on a day. A game already started keeps its own.
  if (saved.results.length) puzzle.set = setOfResults(saved.results) ?? puzzle.set;
  else if (mode !== "practice" && dayset !== null && couldBeSetFor(day, dayset)) puzzle.set = dayset;
  if (!isSet(puzzle.set)) return "missing";
  if (mode === "past" && !saved.results.length && saved.phase === "intro" && spoilsToday(puzzle.set)) return "locked";
  return { puzzle: { ...puzzle, prompts: await loadSet(puzzle.set) }, saved };
}

/** `/?shuffle=1`. Goes on with an unfinished shuffle game, and otherwise deals a new set. */
async function loadShuffle(): Promise<{ puzzle: Puzzle; saved: Saved } | "empty"> {
  const date = easternDate(), key = saveKey({ mode: "shuffle", set: 0, date });
  let saved = load(key, FRESH), set = saved.phase === "done" ? undefined : setOfResults(saved.results), repeat = false;
  if (!set) {
    const dealt = dealSet(saved.phase === "done" ? undefined : saved.set);
    if (!dealt) return "empty";
    ({ set, repeat } = dealt);
    // Kept, so a refresh does not deal again.
    if (saved.phase === "done" || saved.set !== set) store(key, saved = { ...FRESH, set });
  }
  return { puzzle: { date, day: dayNumber(date), set, mode: "shuffle", repeat, prompts: await loadSet(set) }, saved };
}

type Props = { shuffle?: boolean; set: string | null; day?: string | null; dayset?: number | null; beat?: number | null };
export default function Game({ shuffle = false, set, day = null, dayset = null, beat = null }: Props) {
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [failed, setFailed] = useState<"missing" | "locked" | "empty" | "offline" | null>(null);
  const [game, setGame] = useState<Saved>(FRESH);
  const [history, setHistory] = useState<Record<string, number>>({});
  const [now, setNow] = useState(0);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  /** Goes up to load the game again: the day changed, or another tab moved it on. */
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);
  /** What this tab last saw in storage. Anything else there came from another tab. */
  const seen = useRef<string | null>(null);
  const focusMoved = useRef(0);

  /** Saves and shows a new state. If another tab got there first, shows that game instead and returns false. */
  const update = useCallback((state: Saved) => {
    if (!puzzle) return false;
    const key = saveKey(puzzle);
    if (readRaw(key) !== seen.current) { reload(); return false; }
    store(key, state);
    seen.current = readRaw(key);
    setGame(state);
    return true;
  }, [puzzle, reload]);

  useEffect(() => {
    // Runs in the browser only: the date and saved progress are not known at build time.
    let current = true;
    setPuzzle(null);
    setFailed(null);
    setDraft(""); setNote(""); setSuggestion(null);
    loadLog(); // Collects games from before the log existed, before a replay can overwrite one.
    (shuffle ? loadShuffle() : loadPuzzle(set, day, dayset)).then((found) => {
      if (!current) return;
      if (typeof found === "string") return setFailed(found);
      seen.current = readRaw(saveKey(found.puzzle));
      setGame(load(saveKey(found.puzzle), found.saved));
      setHistory(loadHistory());
      setNow(Date.now());
      setPuzzle(found.puzzle);
    }, () => current && setFailed("offline"));
    return () => { current = false; };
  }, [shuffle, set, day, dayset, version]);

  // A tab left open overnight would otherwise start yesterday's game.
  const outdated = useCallback(() => puzzle?.mode === "daily" && game.phase === "intro" && easternDate() !== puzzle.date, [puzzle, game.phase]);
  useEffect(() => {
    const check = () => { if (!document.hidden && outdated()) reload(); };
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => { document.removeEventListener("visibilitychange", check); window.removeEventListener("focus", check); };
  }, [outdated, reload]);

  const terms = useMemo(() => termsIn(puzzle?.prompts ?? []), [puzzle]);
  const round = game.phase === "feedback" ? game.results.length - 1 : game.results.length;
  // By id, so a game saved before a set was edited still lines up with its prompts.
  const prompt = game.phase === "feedback" ? puzzle?.prompts.find((p) => p.id === game.results[round]?.promptId)
    : puzzle?.prompts.find((p) => !game.results.some((r) => r.promptId === p.id));
  const left = Math.max(0, game.endsAt - now);
  const expired = game.phase === "answering" && now >= game.endsAt;

  const finishRound = useCallback((r: Pick<Result, "answer" | "tier" | "fact">, tried: string[]) => {
    if (!prompt || !puzzle) return;
    setDraft(""); setNote(""); setSuggestion(null);
    const results = [...game.results, { promptId: prompt.id, ...r, tried }], finished = results.length >= ROUNDS;
    if (!update({ phase: "feedback", results, endsAt: 0, tried: [], recorded: finished })) return;
    // Now rather than on "See results", so closing the page here keeps the score and the streak.
    if (finished) recordGame({ mode: puzzle.mode, date: puzzle.date, set: puzzle.set, results });
    cue(r.tier ? "accept" : "miss", r.tier ?? undefined);
  }, [game, prompt, puzzle, update]);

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
    focusMoved.current = performance.now();
    if (game.phase === "answering" && !suggestion) input.current?.focus();
    if (game.phase === "feedback") next.current?.focus();
  }, [game.phase, suggestion]);

  const seconds = Math.ceil(left / 1000);
  useEffect(() => { if (game.phase === "answering" && seconds > 0 && seconds <= 5) cue("tick"); }, [game.phase, seconds]);

  /** For buttons that take focus from the answer box: skips a held key and a press that came just too late. */
  const deliberate = (act: () => void) => ({
    onKeyDown: (e: KeyboardEvent) => { if (e.repeat) e.preventDefault(); },
    onClick: () => { if (performance.now() - focusMoved.current >= SETTLE_MS) act(); },
  });

  const startRound = () => {
    if (outdated()) return reload();
    const t = Date.now();
    setNow(t);
    if (update({ ...game, phase: "preview", endsAt: t + PREVIEW_MS })) cue("start");
  };
  const advance = () => {
    if (!puzzle) return;
    if (game.results.length < ROUNDS) return startRound();
    if (!update({ ...game, phase: "done", recorded: true })) return;
    // Games that reached the last round before this was saved earlier.
    if (!game.recorded) recordGame({ mode: puzzle.mode, date: puzzle.date, set: puzzle.set, results: game.results });
    setHistory(loadHistory());
    cue("finish");
  };

  if (failed === "offline") return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>The prompts didn’t load</h1><p>Check your connection, then try again. Your progress is saved.</p><p><button className="primary" onClick={() => location.reload()}>Try again</button></p></main>
  );
  if (failed === "locked") return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>Play today’s set first</h1><p>That day has the same prompts as today, so it opens once you finish.</p><p><Link className="button primary" href="/">Play today’s set</Link></p></main>
  );
  if (failed === "empty") return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>Nothing to shuffle yet</h1><p>Every set is coming up in the next two weeks. Shuffle opens once there are more.</p><p><Link className="button primary" href="/">Play today’s set</Link></p></main>
  );
  if (failed) return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>{set !== null ? `There is no set ${set}` : "That day isn’t available"}</h1><p><Link className="button primary" href="/">Play today’s set</Link></p></main>
  );
  if (!puzzle) return <main className="center"><Clouds /><Mascot mood="idle" /><p role="status">Loading prompts…</p></main>;
  const title = puzzle.mode === "shuffle" ? "Shuffle" : puzzle.mode === "practice" ? `Practice set ${puzzle.set}` : `Day ${puzzle.day}`;

  if (game.phase === "done") return (
    <Results puzzle={puzzle} title={title} results={game.results} history={history} beat={beat}
      onReplay={puzzle.mode === "past" || puzzle.mode === "practice" ? () => setGame(FRESH) : undefined}
      onShuffle={puzzle.mode === "shuffle" ? () => { scrollTo(0, 0); reload(); } : undefined} />
  );

  if (game.phase === "intro") return (
    <main className="intro">
      <div className="sky" aria-hidden="true"><Clouds /><Mascot mood="idle" /><Meadow /></div>
      <div className="intro-copy">
        <h1>Hoofbeats</h1>
        <p className="lede">Most people think horses. You’re after zebras.</p>
        <p>Seven veterinary prompts, {ANSWER_MS / 1000} seconds each. Any correct answer scores, and the rarer it is, the farther you get from the herd.</p>
        {puzzle.mode === "past" && <p><b>This is a past day.</b> Your score is saved, but it won’t change your streak.</p>}
        {puzzle.mode === "shuffle" && <p><b>This is a random set from another day.</b> {puzzle.repeat ? "You’ve played every set that’s open, so it’s one you’ve seen before." : "Your score is saved, but it won’t change your streak."}</p>}
        {beat !== null && <ChallengeBanner beat={beat} mode={puzzle.mode} />}
        <button className="primary" onClick={startRound}>Start {title.toLowerCase()}</button>
        <details><summary>How scoring works</summary>
          <ul className="tiers">{Object.entries(TIERS).map(([id, t]) => (
            <li key={id}><Animal kind={id as Tier} /><b>{t.name}</b><span>{t.blurb}</span><b className="num">{t.points}</b></li>))}
          </ul>
          <p>Wrong guesses are free until time runs out. Your first accepted answer is final.</p>
        </details>
        {puzzle.mode === "shuffle" && <Link className="button" href="/">Today’s set</Link>}
        <Menu shuffle={puzzle.mode !== "shuffle"} />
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
        <h1>{prompt?.text ?? "This prompt has changed"}</h1>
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
              <button className="primary" autoFocus {...deliberate(() => { const s = suggestion; setSuggestion(null); submit(s); })}>Yes, submit it</button>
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
          <button ref={next} className="primary" {...deliberate(advance)}>{game.results.length < ROUNDS ? "Next prompt" : "See results"}</button>
        </section>
      )}
      <Meadow><div className="herd">{game.results.map((r, i) => <Animal key={i} kind={r.tier ?? "miss"} full />)}</div></Meadow>
    </main>
  );
}
