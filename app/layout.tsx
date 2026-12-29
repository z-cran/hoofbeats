import type { Metadata, Viewport } from "next";
import { Jersey_10, Nunito } from "next/font/google";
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

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
