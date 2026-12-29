import type { Metadata } from "next";
import PlayGame from "@/components/PlayGame";
import { SITE_URL } from "@/lib/site";

// One address for the game: links such as ?day=, ?set=, ?beat= and ?shuffle=1 all open this page.
export const metadata: Metadata = { alternates: { canonical: SITE_URL } };

export default function Page() {
  return <PlayGame />;
}
