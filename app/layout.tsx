import type { Metadata, Viewport } from "next";
import { Jersey_10, Nunito } from "next/font/google";
import Analytics from "@/components/Analytics";
import "./globals.css";

const display = Jersey_10({ subsets: ["latin"], weight: "400", variable: "--display" });
const body = Nunito({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = {
  title: "Hoofbeats: the daily vet med game",
  description: "Seven veterinary prompts a day. Common answers are horses. Go find the zebras.",
};
export const viewport: Viewport = {
  themeColor: "#cfe0ff",
  // Chrome on Android shrinks the page for the keyboard, so the short layout applies and the answer box stays in view.
  interactiveWidget: "resizes-content",
};

// Runs before the first paint: hides the mascot until its outfit is on. The timer is for when the app fails to load.
const DRESS = `try{var o=localStorage.getItem("hoofbeats:outfit"),d=document.documentElement.dataset;if(o&&o!=="null"){d.dressing="";setTimeout(function(){delete d.dressing},4000)}}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: DRESS }} />{children}<Analytics /></body></html>;
}
