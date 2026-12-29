"use client";
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { showDate } from "@/lib/day";
import styles from "./Stats.module.css";

const SHOWN = 30;

/** One column per daily game. Point, touch or use the arrow keys to read a score. The table below holds them all. */
export default function ScoreChart({ scores }: { scores: { date: string; score: number }[] }) {
  const recent = scores.slice(-SHOWN);
  const [at, setAt] = useState(recent.length - 1);
  const top = Math.max(200, Math.ceil(Math.max(...recent.map((s) => s.score)) / 100) * 100);
  const picked = recent[at];

  const point = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.min(recent.length - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * recent.length))));
  };
  const key = (e: KeyboardEvent) => {
    const to = { ArrowLeft: at - 1, ArrowDown: at - 1, ArrowRight: at + 1, ArrowUp: at + 1, Home: 0, End: recent.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(Math.min(recent.length - 1, Math.max(0, to)));
  };

  return (
    <div className={`card ${styles.chart}`}>
      <h3>{scores.length > SHOWN ? `Your last ${SHOWN} daily scores` : "Your daily scores"}</h3>
      <p aria-hidden="true"><b>{picked.score}</b> points on {showDate(picked.date)}</p>
      <div className={styles.plot}>
        <div className={styles.axis} aria-hidden="true"><span>{top}</span><span>{top / 2}</span><span>0</span></div>
        <div className={styles.columns} role="slider" tabIndex={0} aria-label="Daily scores by date" aria-valuemin={1} aria-valuemax={recent.length}
          aria-valuenow={at + 1} aria-valuetext={`${showDate(picked.date)}: ${picked.score} points`} onPointerMove={point} onPointerDown={point} onKeyDown={key}>
          {recent.map((s, i) => <span key={s.date} className={i === at ? styles.picked : undefined}><i style={{ height: `${(s.score / top) * 100}%` }} /></span>)}
        </div>
        <div className={styles.ends} aria-hidden="true"><span>{showDate(recent[0].date, { month: "short", day: "numeric" })}</span><span>{showDate(recent.at(-1)!.date, { month: "short", day: "numeric" })}</span></div>
      </div>
      <details><summary>Every daily score</summary>
        <div className={styles.table} tabIndex={0} role="region" aria-label="Every daily score">
          <table><thead><tr><th scope="col">Date</th><th scope="col">Points</th></tr></thead>
            <tbody>{[...scores].reverse().map((s) => <tr key={s.date}><td>{showDate(s.date, { month: "short", day: "numeric", year: "numeric" })}</td><td className="num">{s.score}</td></tr>)}</tbody></table>
        </div>
      </details>
    </div>
  );
}
