import Page from "@/components/Page";
import PastDays from "@/components/PastDays";

export const metadata = { title: "Past days · Hoofbeats" };

export default function PastPage() {
  return <Page title="Past days"><PastDays /></Page>;
}
