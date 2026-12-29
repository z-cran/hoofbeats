import { findPrompt, KNOWN_TERMS } from "@/lib/game";
import { checkAnswer } from "@/lib/match";
import { MAX_ANSWER_LENGTH } from "@/lib/tiers";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const prompt = typeof body?.promptId === "string" ? findPrompt(body.promptId) : undefined;
  if (!prompt || typeof body.answer !== "string" || body.answer.length > MAX_ANSWER_LENGTH) {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  return Response.json(checkAnswer(prompt, body.answer, KNOWN_TERMS));
}
