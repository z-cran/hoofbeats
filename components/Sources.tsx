"use client";
import { useEffect, useState } from "react";
import type { Reference } from "@/content/sources";
import styles from "./Sources.module.css";

/** References for a prompt as a whole. The list is a separate download, fetched once the results are on screen. */
export default function Sources({ promptId }: { promptId: string }) {
  const [list, setList] = useState<Reference[]>([]);
  useEffect(() => {
    let current = true;
    import("@/content/sources").then((m) => { if (current) setList(m.sources[promptId] ?? []); }, () => { /* offline: the answers still work without it */ });
    return () => { current = false; };
  }, [promptId]);

  if (!list.length) return null;
  return (
    <details className={styles.box}>
      <summary className={styles.summary}>References <small>{list.length}</small></summary>
      <p>Pages we opened while writing this prompt. They support parts of the list, not every answer.</p>
      <ul>{list.map((r) => (
        <li key={r.url}>
          <a href={r.url} target="_blank" rel="noopener noreferrer"><b>{r.title}</b>
            <small>{r.site}{r.note && <> · {r.note}</>}</small><span className="sr"> (opens in a new tab)</span></a>
        </li>))}
      </ul>
    </details>
  );
}
