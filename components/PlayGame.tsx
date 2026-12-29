"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Game from "./Game";
import Welcome from "./Welcome";

function Play() {
  const params = useSearchParams();
  const set = params.get("set"), day = params.get("day"), beat = params.get("beat"), dayset = params.get("dayset"), shuffle = set === null && params.has("shuffle");
  return <Game key={`${set}/${day}/${shuffle}`} shuffle={shuffle} set={set} day={day} dayset={dayset && /^\d{1,3}$/.test(dayset) ? Number(dayset) : null} beat={beat && /^\d{1,3}$/.test(beat) ? Number(beat) : null} />;
}

export default function PlayGame() {
  return <Suspense fallback={<Welcome />}><Play /></Suspense>;
}
