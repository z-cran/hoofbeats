import { getSet } from "@/lib/game";

/** Full answer lists. The client asks for these only after the last round. */
export function GET(req: Request) {
  const prompts = getSet(Number(new URL(req.url).searchParams.get("set")));
  if (!prompts) return Response.json({ error: "No such set" }, { status: 404 });
  return Response.json(Object.fromEntries(
    prompts.map((p) => [p.id, p.answers.map(({ name, tier, fact }) => ({ name, tier, fact }))]),
  ));
}
