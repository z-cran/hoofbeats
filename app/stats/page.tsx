import Page from "@/components/Page";
import Stats from "@/components/Stats";

// Personal to each player, so there is nothing here for a search engine.
export const metadata = { title: "My stats · Hoofbeats", robots: { index: false, follow: true } };

export default function StatsPage() {
  return <Page title="My stats"><Stats /></Page>;
}
