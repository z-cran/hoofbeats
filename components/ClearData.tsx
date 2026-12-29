"use client";
import { useRef } from "react";
import { clearData, type Stats } from "@/lib/stats";
import styles from "./Stats.module.css";

const NOTICE = "hoofbeats:cleared";
/** True once, on the page load right after clearing. */
export function takeClearedNotice(): boolean {
  try { const cleared = sessionStorage.getItem(NOTICE) !== null; sessionStorage.removeItem(NOTICE); return cleared; } catch { return false; }
}

export default function ClearData({ stats }: { stats: Stats }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const clear = () => {
    try { clearData(); sessionStorage.setItem(NOTICE, "1"); } catch { /* storage blocked: nothing was saved */ }
    location.reload(); // Also resets anything the page has already read, such as sound and outfits.
  };
  const games = stats.daily.length, days = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;
  return (
    <section className={styles.clear}>
      <p className={styles.dim}>Your games are saved only in this browser.</p>
      <button onClick={() => dialog.current?.showModal()}>Clear my data</button>
      <dialog ref={dialog} className={`card ${styles.dialog}`} aria-labelledby="clear-title" aria-describedby="clear-text">
        <h2 id="clear-title">Delete all your data?</h2>
        <div id="clear-text">
          <p>This deletes everything Hoofbeats has saved in this browser:</p>
          <ul>
            <li>{games ? `${games === 1 ? "Your 1 daily score" : `All ${games} daily scores`}, your current streak (${days(stats.current)}) and your best streak (${days(stats.best)})` : "Your daily scores and streaks"}</li>
            <li>Your past-day, shuffle and practice scores</li>
            <li>Your answers, and any game you haven’t finished</li>
            <li>Your herd, Quagga collection and zebra outfits</li>
            <li>Your sound setting</li>
          </ul>
          <p><b>There is no other copy, so you can’t undo this.</b></p>
        </div>
        <div className={styles.choices}>
          <button autoFocus onClick={() => dialog.current?.close()}>Keep my data</button>
          <button className="primary" onClick={clear}>Delete everything</button>
        </div>
      </dialog>
    </section>
  );
}
