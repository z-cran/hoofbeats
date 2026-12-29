import Page from "@/components/Page";
import StickerBook from "@/components/StickerBook";

// Personal to each player, so there is nothing here for a search engine.
export const metadata = { title: "Quagga collection · Hoofbeats", robots: { index: false, follow: true } };

export default function QuaggasPage() {
  return <Page title="Quagga collection" mood="happy"><StickerBook /></Page>;
}
