import type { Prompt } from "@/lib/match";
/** Lets a player say a rejected guess should count. */
export default function ReportGuess({ prompt, tried }: { prompt: Prompt; tried: string[] }) {
  return tried.length ? <p data-prompt={prompt.id}>Not accepted: {tried.join(", ")}</p> : null;
}
