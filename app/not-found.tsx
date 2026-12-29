import Link from "next/link";
import Mascot, { Clouds } from "@/components/Mascot";

export default function NotFound() {
  return (
    <main className="center"><Clouds /><Mascot mood="curious" /><h1>Page not found</h1><p><Link className="button primary" href="/">Play today’s set</Link></p></main>
  );
}
