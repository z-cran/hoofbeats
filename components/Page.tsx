import Link from "next/link";
import type { ReactNode } from "react";
import Mascot, { Clouds, Meadow, type Mood } from "./Mascot";
import Menu from "./Menu";

/** Shared frame for the pages outside the game. */
export default function Page({ title, mood = "idle", children }: { title: string; mood?: Mood; children: ReactNode }) {
  return (
    <main className="page">
      <div className="sky" aria-hidden="true"><Clouds /><Mascot mood={mood} /><Meadow /></div>
      <h1>{title}</h1>
      <p><Link className="button primary" href="/">Play today’s set</Link></p>
      {children}
      <Menu />
    </main>
  );
}
