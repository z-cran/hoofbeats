import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display" });
const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--body" });

export const metadata: Metadata = {
  title: "Hoofbeats: the daily vet med game",
  description: "Seven veterinary prompts a day. Common answers are horses. Go find the zebras.",
};
export const viewport: Viewport = { themeColor: "#17352b" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
