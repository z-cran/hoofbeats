import Game from "@/components/Game";

export default async function Page({ searchParams }: { searchParams: Promise<{ set?: string }> }) {
  const { set } = await searchParams;
  return <Game key={set ?? "daily"} set={typeof set === "string" ? set : null} />;
}
