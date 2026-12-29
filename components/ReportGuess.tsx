"use client";
import { useEffect, useId, useState } from "react";
import type { Prompt } from "@/lib/match";
import { issueUrl, loadReported, markReported, MAX_REASON_LENGTH, reportKey, reportText, uniqueGuesses, type Reported } from "@/lib/report";
import styles from "./ReportGuess.module.css";

const DONE: Record<Reported, string> = { shared: "You shared this", github: "You opened GitHub for this", copied: "You copied this" };

/** Lets a player say a rejected guess should count. */
export default function ReportGuess({ prompt, tried }: { prompt: Prompt; tried: string[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const [reported, setReported] = useState<Record<string, Reported>>({});
  const id = useId();
  useEffect(() => setReported(loadReported()), []);

  const guesses = uniqueGuesses(tried);
  if (!guesses.length) return null;
  return (
    <section className={styles.box} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>Not accepted</h3>
      <ul>{guesses.map((guess, i) => {
        const done = reported[reportKey(prompt.id, guess)], isOpen = open === guess;
        return (
          <li key={guess}>
            <div className={styles.row}>
              <span><b>{guess}</b>{done && <small>{DONE[done]}</small>}</span>
              <button className={styles.ask} aria-expanded={isOpen} aria-controls={`${id}-${i}`} aria-label={`${guess}: ${done ? "report again" : "this should count"}`}
                onClick={() => setOpen(isOpen ? null : guess)}>{done ? "Report again" : "This should count"}</button>
            </div>
            <div id={`${id}-${i}`} hidden={!isOpen}>
              {isOpen && <Report prompt={prompt} guess={guess} onDone={(how) => setReported(markReported(prompt.id, guess, how))} />}
            </div>
          </li>);
      })}</ul>
    </section>
  );
}

function Report({ prompt, guess, onDone }: { prompt: Prompt; guess: string; onDone: (how: Reported) => void }) {
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const id = useId();
  // Only drawn after a tap, so the browser is known.
  const canShare = typeof navigator.share === "function";
  const text = reportText(prompt, guess, reason);

  const share = async () => {
    try { await navigator.share({ text }); onDone("shared"); setMessage("Shared. Thank you!"); }
    catch (e) { setMessage((e as Error).name === "AbortError" ? "" : "Sharing didn’t work. Try Copy text."); }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); onDone("copied"); setMessage("Copied. Paste it in a message to whoever runs the game."); }
    catch { setMessage("Your browser blocked copying."); }
  };
  return (
    <div className={styles.panel}>
      <label htmlFor={id}>Why should it count? <small>Optional</small></label>
      <input id={id} value={reason} onChange={(e) => setReason(e.target.value)} maxLength={MAX_REASON_LENGTH} autoComplete="off" />
      <p>{canShare ? "Share or copy this, and send it to whoever runs the game." : "Copy this, and send it to whoever runs the game."}</p>
      <div className={styles.actions}>
        {canShare && <button className="primary" onClick={share}>Share</button>}
        <button className={canShare ? undefined : "primary"} onClick={copy}>Copy text</button>
      </div>
      <p>Or open a GitHub issue. It is public and needs a GitHub account. You can check it before you submit.</p>
      <div className={styles.actions}>
        <a className="button" href={issueUrl(prompt, guess, reason)} target="_blank" rel="noopener noreferrer"
          onClick={() => { onDone("github"); setMessage("GitHub opened in a new tab. Submit the issue there to finish."); }}>Open GitHub issue<span className="sr"> (opens in a new tab)</span></a>
      </div>
      <p role="status" className={styles.status}>{message}</p>
    </div>
  );
}
