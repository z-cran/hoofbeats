"use client";
import { useEffect, useState } from "react";
import { easternDate } from "@/lib/day";
import { loadLog } from "@/lib/progress";
import { hasData, MIN_GAMES, MIN_PROMPTS, summarize, type Stats as Summary } from "@/lib/stats";
import { TIER_IDS, TIERS } from "@/lib/tiers";
import { TOPICS } from "@/lib/topics";
import ClearData, { takeClearedNotice } from "./ClearData";
import { Animal } from "./Pixel";
import ScoreChart from "./ScoreChart";
import styles from "./Stats.module.css";

const count = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

export default function Stats() {
  const [state, setState] = useState<{ stats: Summary; saved: boolean; cleared: boolean } | null>(null);
  useEffect(() => {
    setState({ saved: hasData(), stats: summarize(loadLog(), easternDate()), cleared: takeClearedNotice() });
  }, []);
  if (!state) return <p className={styles.center} role="status">Counting your herd…</p>;

  const { stats: s, saved, cleared } = state;
  const notice = cleared && <p role="status" className={styles.center}><b>Your data has been deleted.</b></p>;
  if (!s.daily.length && !s.past && !s.shuffle && !s.practice) return (
    <>
      {notice}
      <section className={`card ${styles.empty}`}>
        <div className={styles.lineup} aria-hidden="true">{TIER_IDS.map((t) => <Animal key={t} kind={t} full />)}</div>
        <h2>Your herd is waiting</h2>
        <p>Finish a set and your scores, streak and the animals you earn will show up here.</p>
      </section>
      {saved && <ClearData stats={s} />}
    </>
  );

  const extras = new Intl.ListFormat("en-US").format([
    s.past ? count(s.past, "past-day game") : "", s.shuffle ? count(s.shuffle, "shuffle game") : "", s.practice ? count(s.practice, "practice game") : "",
  ].filter(Boolean));
  return (
    <>
      {notice}
      <section className={styles.section} aria-labelledby="daily">
        <h2 id="daily" className="striped">Daily games</h2>
        <dl className={styles.tiles}>
          <div className="card"><dt>Current streak</dt><dd>{count(s.current, "day")}</dd></div>
          <div className="card"><dt>Best streak</dt><dd>{count(s.best, "day")}</dd></div>
          <div className="card"><dt>Games</dt><dd>{s.daily.length.toLocaleString("en-US")}</dd></div>
          <div className="card"><dt>Best score</dt><dd>{s.bestScore ?? "–"}</dd></div>
          <div className="card"><dt>Average</dt><dd>{s.average ?? <small>After {MIN_GAMES} games</small>}</dd></div>
        </dl>
        {s.current > 0 && !s.playedToday && <p>Play today’s set to keep your streak going.</p>}
        {!s.daily.length && <p>Your first daily game starts a streak.</p>}
        {s.daily.length >= MIN_GAMES && <ScoreChart scores={s.daily} />}
        {extras && <p className={styles.dim}>You’ve also finished {extras}. Those don’t count toward the numbers above.</p>}
      </section>

      <section className={styles.section} aria-labelledby="herd">
        <h2 id="herd" className="striped">Your herd</h2>
        <p className={styles.dim}>One animal for every accepted answer in a daily game.{extras && " Your other games are counted separately."}</p>
        <ul className={styles.herd}>{TIER_IDS.map((t) => {
          const { daily, other } = s.herd[t];
          return (
            <li key={t} className={`card ${daily + other ? "" : styles.none}`}>
              <Animal kind={t} full /><h3>{TIERS[t].name}</h3><b>{daily.toLocaleString("en-US")}</b>
              {extras && <small>+{other.toLocaleString("en-US")} in other games</small>}
            </li>
          );
        })}</ul>
      </section>

      <section className={styles.section} aria-labelledby="topics">
        <h2 id="topics" className="striped">By topic</h2>
        {s.strongest && <p>Your strongest topic so far is <b>{TOPICS[s.strongest]}</b>.</p>}
        {s.toughest && <p>Your toughest topic so far is <b>{TOPICS[s.toughest]}</b>.</p>}
        {!s.strongest && !s.toughest && <p>{s.topics.length > 1 ? "No topic stands out as your best or toughest yet." : `A topic gets a score once you’ve played ${MIN_PROMPTS} different prompts in it.`}</p>}
        <div className={`card ${styles.topics}`}>
          {s.topics.length > 0 && <>
            <h3>Average points per prompt, out of 100</h3>
            <ul>{s.topics.map((t) => (
              <li key={t.topic}><span>{TOPICS[t.topic]} <small>{count(t.prompts, "prompt")}</small></span>
                <span className={styles.meter}><i style={{ width: `${t.average}%` }} /><b className="num">{t.average}</b></span></li>))}
            </ul>
          </>}
          {s.waiting.length > 0 && <>
            <h3>{s.topics.length ? "Not enough prompts yet" : "Prompts played so far"}</h3>
            <ul className={styles.waiting}>{s.waiting.map((t) => <li key={t.topic}><span>{TOPICS[t.topic]}</span><span className="num">{t.prompts} of {MIN_PROMPTS}</span></li>)}</ul>
          </>}
        </div>
        <p className={styles.dim}>Only your first try at each prompt counts here, from any kind of game.</p>
      </section>
      <ClearData stats={s} />
    </>
  );
}
