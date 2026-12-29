"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { easternDate, showDate } from "@/lib/day";
import { SET_COUNT, setForDay, setNumberOf } from "@/lib/catalog";
import { byMonth, nextNew, pastDays, type PastDay } from "@/lib/past";
import { load, loadLog } from "@/lib/progress";
import styles from "./PastDays.module.css";
import { Sprite } from "./Pixel";
import { HOOFPRINT } from "./sprites";

const PRINT = { f: "#a78be0" };
const link = (d: PastDay) => ({ pathname: "/", query: { day: d.date } });
const unfinished = (date: string) => {
  const saved = load<{ phase?: string } | null>(`hoofbeats:day:${date}`, null);
  return !!saved?.phase && saved.phase !== "intro" && saved.phase !== "done";
};

function noteFor(d: PastDay): string {
  const repeat = d.spoilsToday ? "Same prompts as today. Play today’s set first."
    : d.score !== null ? ""
    : d.seen ? "Repeat: you’ve played these prompts"
    : d.sameAs ? `Same prompts as Day ${d.sameAs}` : "";
  const played = d.score === null ? "" : d.onTheDay ? "Played on the day" : "Played later";
  const replay = d.bestReplay !== null && d.bestReplay > d.score! ? `Best replay ${d.bestReplay}` : "";
  return [d.unfinished ? "Not finished" : "", played, replay, repeat].filter(Boolean).join(" · ");
}

export default function PastDays() {
  const [days, setDays] = useState<PastDay[] | null>(null);
  useEffect(() => {
    // The date and saved games are only known in the browser.
    setDays(pastDays({ today: easternDate(), log: loadLog(), setForDay, setNumberOf, unfinished }));
  }, []);

  if (!days) return <p className={styles.center} role="status">Finding past days…</p>;
  if (!days.length) return (
    <section className={`card ${styles.empty}`}>
      <div className={styles.trail} aria-hidden="true">{[0, 1, 2].map((i) => <Sprite key={i} grid={HOOFPRINT} colors={PRINT} />)}</div>
      <h2>Today is the very first day</h2>
      <p>Each day’s set moves here at midnight Eastern, so you can catch up on any you miss.</p>
    </section>
  );

  const played = days.filter((d) => d.score !== null).length, fresh = nextNew(days);
  return (
    <>
      <div className={styles.center}>
        <p className="lede">You’ve played {played} of {days.length} past {days.length === 1 ? "day" : "days"}.</p>
        <p>Past days don’t change your streak or your daily scores.</p>
        {days.length > SET_COUNT && <p className={styles.dim}>There are {SET_COUNT} sets of prompts so far, so days start to repeat after Day {SET_COUNT}.</p>}
        {fresh && days.length > 1 && <Link className="button" href={link(fresh)}>Play one you haven’t seen: Day {fresh.day}</Link>}
      </div>
      {byMonth(days).map(({ month, days }, i) => (
        <details key={month} className={`card ${styles.month}`} open={i === 0}>
          <summary><h2>{showDate(`${month}-01`, { month: "long", year: "numeric" })}</h2>
            <span className="num">{days.filter((d) => d.score !== null).length} of {days.length} played</span></summary>
          <ul>{days.map((d) => {
            const note = noteFor(d);
            return (
              <li key={d.date}><Link href={link(d)}>
                <span><b>Day {d.day}</b> <span className={styles.date}>{showDate(d.date)}</span>{note && <small>{note}</small>}</span>
                {d.unfinished ? <b className={styles.go}>Continue</b>
                  : d.score !== null ? <b className={styles.score}>{d.score}<span className="sr"> points</span></b>
                  : <b className={styles.go}>{d.seen ? "Play again" : "Play"}</b>}
              </Link></li>
            );
          })}</ul>
        </details>
      ))}
    </>
  );
}
