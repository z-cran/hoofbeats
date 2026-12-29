import Page from "@/components/Page";
import Wardrobe from "@/components/Wardrobe";

// Personal to each player, so there is nothing here for a search engine.
export const metadata = { title: "Zebra outfits · Hoofbeats", robots: { index: false, follow: true } };

export default function WardrobePage() {
  return <Page title="Zebra outfits" mood="happy"><Wardrobe /></Page>;
}
