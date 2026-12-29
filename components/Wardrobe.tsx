"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { onOutfitChange, OUTFITS, progress, wear, wornOutfit } from "@/lib/outfits";
import { loadLog } from "@/lib/progress";
import Mascot from "./Mascot";
import { Sprite } from "./Pixel";
import { LOCK } from "./sprites";
import styles from "./Wardrobe.module.css";

export default function Wardrobe() {
  /** Null until this browser's log has been read. */
  const [have, setHave] = useState<ReturnType<typeof progress> | null>(null);
  const worn = useSyncExternalStore(onOutfitChange, wornOutfit, () => null);
  useEffect(() => setHave(progress(loadLog())), []);

  if (!have) return <p className={styles.center} role="status">Opening the wardrobe…</p>;
  const open = OUTFITS.filter((o) => have[o.id] >= o.count).length;
  return (
    <>
      <p className={styles.center}><b className="num">{open} of {OUTFITS.length} unlocked.</b> {open ? "Tap one to wear it everywhere in the game." : "Finish a game to unlock your first."}</p>
      <ul className={styles.rack}>
        <li>
          <button aria-pressed={worn === null} onClick={() => wear(null)}>
            <span className={styles.stand}><Mascot mood="idle" outfit={null} /></span>
            <b>Just stripes</b><small>{worn === null ? "Wearing" : "Tap to wear"}</small>
          </button>
        </li>
        {OUTFITS.map((o) => have[o.id] >= o.count ? (
          <li key={o.id}>
            <button aria-pressed={worn === o.id} onClick={() => wear(o.id)}>
              <span className={styles.stand}><Mascot mood={worn === o.id ? "happy" : "idle"} outfit={o.id} /></span>
              <b>{o.name}</b><small>{worn === o.id ? "Wearing" : "Tap to wear"}</small>
            </button>
          </li>
        ) : (
          <li key={o.id} className={styles.locked}>
            <span className={styles.stand}><Mascot mood="idle" outfit={o.id} /><span className={styles.lock}><Sprite grid={LOCK} /></span></span>
            <b>{o.name}</b><small><span className="sr">Locked. </span>{o.earn}</small>
            {o.count > 1 && <>
              <span className={styles.bar} aria-hidden="true"><i style={{ width: `${(have[o.id] / o.count) * 100}%` }} /></span>
              <small className="num">{have[o.id]} of {o.count}</small>
            </>}
          </li>
        ))}
      </ul>
    </>
  );
}
