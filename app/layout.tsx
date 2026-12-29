import type { Metadata, Viewport } from "next";
import { Jersey_10, Nunito } from "next/font/google";
import Analytics from "@/components/Analytics";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Jersey_10({ subsets: ["latin"], weight: "400", variable: "--display" });
const body = Nunito({ subsets: ["latin"], variable: "--body" });

const SOCIAL = {
  title: "Think horses. Then find the zebras.",
  description: "A free daily vet med game. Seven prompts, 45 seconds each, and something to learn from every answer.",
};
export const metadata: Metadata = {
  // The host only: Next adds the base path to app/opengraph-image.png itself, so including it here would double it.
  metadataBase: new URL(new URL(SITE_URL).origin),
  title: "Hoofbeats: a free daily vet med learning game",
  description: "Seven quick veterinary prompts a day, with a short note on every answer. Free, no account. Made for vet and vet tech students, and anyone still learning.",
  openGraph: { ...SOCIAL, type: "website", siteName: "Hoofbeats", locale: "en_US", url: SITE_URL },
  twitter: { ...SOCIAL, card: "summary_large_image" },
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
