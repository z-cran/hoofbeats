"use client";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { gainedBy, onOutfitChange, wear, wornOutfit } from "@/lib/outfits";
import { loadLog } from "@/lib/progress";
import type { Puzzle } from "./Game";
import Mascot from "./Mascot";
import styles from "./NewUnlocks.module.css";
import { Sprite } from "./Pixel";
import { sticker } from "./stickers";

/** On the results: outfits and Quagga stickers this game earned. Nothing when there are none. */
export default function NewUnlocks({ puzzle }: { puzzle: Puzzle }) {
  const [gained, setGained] = useState<ReturnType<typeof gainedBy> | null>(null);
  const worn = useSyncExternalStore(onOutfitChange, wornOutfit, () => null);
  useEffect(() => setGained(gainedBy(loadLog(), puzzle)), [puzzle]);
  if (!gained || !(gained.outfits.length + gained.quaggas.length)) return null;
  const { outfits, quaggas } = gained;
  return (
    <ul className={`card ${styles.new}`} aria-label="Unlocked by this game">
      {outfits.map((o) => (
        <li key={o.id}>
          <span className={styles.face}><Mascot mood="happy" outfit={o.id} /></span>
          <span><small>New outfit</small><b>{o.name}</b></span>
          <button disabled={worn === o.id} onClick={() => wear(o.id)}>{worn === o.id ? "Wearing" : <>Wear it<span className="sr">: {o.name}</span></>}</button>
        </li>
      ))}
      {quaggas.length > 0 && (
        <li>
          <span className={styles.face}><Sprite {...sticker(quaggas[0])} /></span>
          <span><small>Quagga collection</small><b>{quaggas.length === 1 ? "New sticker" : `${quaggas.length} new stickers`}</b></span>
          <Link className="button" href="/quaggas">See {quaggas.length === 1 ? "it" : "them"}</Link>
        </li>
      )}
    </ul>
  );
}
