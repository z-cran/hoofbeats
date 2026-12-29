export const TIERS = {
  horse: { name: "Horse", points: 10, emoji: "🐴", blurb: "The answer everyone thinks of first." },
  painted: { name: "Painted Horse", points: 15, emoji: "🎨", blurb: "Looks like a zebra. Everyone reaches for it." },
  mule: { name: "Mule", points: 30, emoji: "🫏", blurb: "Solid working knowledge." },
  zebra: { name: "Zebra", points: 60, emoji: "🦓", blurb: "Genuinely uncommon. Good pull." },
  okapi: { name: "Okapi", points: 85, emoji: "🦒", blurb: "Few people get this far from the herd." },
  quagga: { name: "Quagga", points: 100, emoji: "🌟", blurb: "The hidden gem of this prompt." },
} as const;

export type Tier = keyof typeof TIERS;
export const TIER_IDS = Object.keys(TIERS) as Tier[];
export const ROUNDS = 7;
export const PREVIEW_MS = 3_000;
export const ANSWER_MS = 45_000;
export const MAX_ANSWER_LENGTH = 120;
