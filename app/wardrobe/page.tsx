import Page from "@/components/Page";
import Wardrobe from "@/components/Wardrobe";

export const metadata = { title: "Zebra outfits · Hoofbeats" };

export default function WardrobePage() {
  return <Page title="Zebra outfits" mood="happy"><Wardrobe /></Page>;
}
