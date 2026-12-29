import Page from "@/components/Page";
import PastDays from "@/components/PastDays";

// Personal to each player, so there is nothing here for a search engine.
export const metadata = { title: "Past days · Hoofbeats", robots: { index: false, follow: true } };

export default function PastPage() {
  return <Page title="Past days"><PastDays /></Page>;
}
