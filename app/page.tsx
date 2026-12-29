"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Game from "@/components/Game";

function Play() {
  const set = useSearchParams().get("set");
  return <Game key={set ?? "daily"} set={set} />;
}

export default function Page() {
  return <Suspense><Play /></Suspense>;
}
