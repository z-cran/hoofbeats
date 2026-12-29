import { dayNumber, easternDate } from "@/lib/day";
import { getSet, setForDay } from "@/lib/game";

export const dynamic = "force-dynamic";

/** ?set=2 plays a specific set as practice. Without it, today's set. */
export function GET(req: Request) {
  const asked = new URL(req.url).searchParams.get("set");
  const date = easternDate();
  const day = dayNumber(date);
  const set = asked === null ? setForDay(day) : Number(asked);
  const prompts = getSet(set);
  if (!prompts) return Response.json({ error: "No such set" }, { status: 404 });
  return Response.json({
    date, day, set, practice: asked !== null,
    prompts: prompts.map(({ id, text, scope }) => ({ id, text, scope })),
  });
}
