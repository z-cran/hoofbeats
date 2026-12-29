import gems from "../content/gems.json" with { type: "json" };

/** Every prompt's Quagga, in book order. Import this only where stickers are shown: it holds answers. */
export type Gem = { set: number; promptId: string; text: string; quagga: string; fact: string };
export const GEMS: Gem[] = gems;
