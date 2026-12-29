"use client";
import { useEffect, useRef, useState } from "react";
import { catalog, type CatalogEntry } from "@/lib/catalog";
import { quaggaPrompts } from "@/lib/outfits";
import { loadLog } from "@/lib/progress";
import { Hoofprint, Sprite } from "./Pixel";
import { sticker } from "./stickers";
import styles from "./StickerBook.module.css";

/** Up to this many, every sticker is shown with its fact. Past it, they become a grid you tap. */
const ROOMY = 6;
/** The grid starts with this many; a button shows the rest. */
const FIRST = 30;
/** Empty spaces drawn before the rest are only counted. */
const SPACES = 21;

const About = ({ gem }: { gem: CatalogEntry }) => (
  <>
    <h2>{gem.quagga}</h2>
    <p className={styles.prompt}>{gem.text}</p>
    <p>{gem.fact}</p>
  </>
);

export default function StickerBook() {
  /** Newest first. Null until this browser's log has been read. */
  const [found, setFound] = useState<CatalogEntry[] | null>(null);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const gems = catalog(), byId = new Map(gems.map((c) => [c.promptId, c]));
    setTotal(gems.length);
    setFound(quaggaPrompts(loadLog()).reverse().flatMap((id) => byId.get(id) ?? []));
  }, []);
  useEffect(() => { if (open !== null && !dialog.current?.open) dialog.current?.showModal(); }, [open]);

  if (!found) return <p className={styles.center} role="status">Opening your sticker book…</p>;

  const words = search.trim().toLowerCase();
  const shown = words ? found.filter((g) => `${g.quagga} ${g.text}`.toLowerCase().includes(words)) : found;
  const left = total - found.length, gem = open === null ? undefined : shown[open];
  return (
    <>
      <p className={styles.center}>
        <b className="num">{found.length} of {total} found.</b> Every prompt hides one Quagga, its rarest answer. Name it in any game to earn its sticker.
      </p>

      {found.length > 0 && found.length <= ROOMY && (
        <ul className={styles.roomy}>
          {found.map((g) => <li key={g.promptId} className="card"><Sprite {...sticker(g.promptId)} /><div><About gem={g} /></div></li>)}
        </ul>
      )}

      {found.length > ROOMY && (
        <>
          {found.length > 12 && (
            <label className={styles.search}>Search your stickers
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} autoComplete="off" />
            </label>
          )}
          <ul className={styles.grid}>
            {(all || words ? shown : shown.slice(0, FIRST)).map((g, i) => (
              <li key={g.promptId}><button aria-haspopup="dialog" onClick={() => setOpen(i)}><Sprite {...sticker(g.promptId)} /><span>{g.quagga}</span></button></li>
            ))}
          </ul>
          {!all && !words && shown.length > FIRST && <button className={styles.more} onClick={() => setAll(true)}>Show all {shown.length} stickers</button>}
          {words && <p className={styles.center} role="status">{shown.length ? `${shown.length} found` : "No stickers match that."}</p>}
        </>
      )}

      {left > 0 ? !words && (
        <section className={styles.missing}>
          <h2 className="striped">Still out there</h2>
          <p>{left} {left === 1 ? "Quagga is" : "Quaggas are"} waiting to be found.</p>
          <div className={styles.spaces} aria-hidden="true">
            {Array.from({ length: Math.min(left, SPACES) }, (_, i) => <span key={i}><Hoofprint current={false} /></span>)}
          </div>
          {left > SPACES && <p aria-hidden="true">and {left - SPACES} more</p>}
        </section>
      ) : <p className={styles.center}><b>You found every one.</b> The herd is in awe.</p>}

      <dialog ref={dialog} className={styles.dialog} aria-label={gem?.quagga} onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        {gem && (
          <div className={styles.sheet}>
            <Sprite key={gem.promptId} {...sticker(gem.promptId)} />
            <div aria-live="polite"><About gem={gem} /></div>
            <div className={styles.turn}>
              {shown.length > 1 && <button onClick={() => setOpen((open! + shown.length - 1) % shown.length)}>Previous</button>}
              <button className="primary" autoFocus onClick={() => dialog.current?.close()}>Close</button>
              {shown.length > 1 && <button onClick={() => setOpen((open! + 1) % shown.length)}>Next</button>}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
