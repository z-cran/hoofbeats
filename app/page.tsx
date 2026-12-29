"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Game from "@/components/Game";

function Play() {
  const params = useSearchParams();
  const set = params.get("set"), day = params.get("day"), beat = params.get("beat"), dayset = params.get("dayset");
  return <Game key={`${set}/${day}`} set={set} day={day} dayset={dayset && /^\d{1,3}$/.test(dayset) ? Number(dayset) : null} beat={beat && /^\d{1,3}$/.test(beat) ? Number(beat) : null} />;
}

export default function Page() {
  return <Suspense><Play /></Suspense>;
}
