import { BLOSSOM, BODY, FLOWER, HEAD, HEART, mirrored, paint, SPARKLE, stamp, STAR, TULIP, type Grid } from "./sprites.ts";

/**
 * Quagga stickers. Each prompt id is hashed into a coat, stripes, pose, scene, shape and frame,
 * so a prompt always gets the same sticker and no two look alike.
 */
export type Sticker = { grid: Grid; colors: Record<string, string> };
const SIZE = 44, MID = SIZE / 2;

/** c coat, d stripes, m mane, n belly and muzzle, h hooves, t tail */
const COATS = [
  ["#f3bd6f", "#94583f", "#94583f", "#ffe9c9"], // honey
  ["#ffb3c7", "#b8487a", "#b8487a", "#ffe6ee"], // rose
  ["#a9e3cb", "#3d8f7b", "#3d8f7b", "#e6fbf0"], // mint
  ["#a9cdfa", "#4a6fb8", "#4a6fb8", "#e6f2ff"], // blueberry
  ["#cdb8f2", "#6a49b0", "#6a49b0", "#f1e9ff"], // lilac
  ["#c98d74", "#6b3d3f", "#6b3d3f", "#f6d9c4"], // cocoa
  ["#fff6e6", "#c9875a", "#c9875a", "#ffe3c2"], // cream
  ["#ffc79a", "#c4543f", "#8f3b47", "#fff0dd"], // apricot
  ["#b8b3cf", "#54466f", "#54466f", "#ebe7f5"], // storm
  ["#ffe08a", "#d0762f", "#a8523a", "#fff6d3"], // butter
];
/** Two sky colours, a detail colour, two ground colours and the frame. */
const SCENES = [
  ["#cfe0ff", "#e4edff", "#ffffff", "#b9ecd2", "#86d6b0", "#8ec9f7"],
  ["#ffd9e6", "#ffeaf0", "#ffffff", "#ffc4d9", "#ee86ac", "#ee86ac"],
  ["#dcdcff", "#ebe2fa", "#fffafc", "#cbbbe6", "#a78be0", "#a78be0"],
  ["#fff0b8", "#fff8dc", "#ffffff", "#ffd970", "#f0b43c", "#f0b43c"],
  ["#ccf3e1", "#e5faf0", "#ffffff", "#8fdcc0", "#5cbf9e", "#5cbf9e"],
  ["#5d4b94", "#7c69b8", "#ffe9a3", "#a78be0", "#8a6bcb", "#ffd970"],
  ["#ffd1b0", "#ffe6cc", "#fff6e6", "#f7a98b", "#e2795f", "#ec5f8f"],
  ["#3f6b9e", "#5c8bc0", "#e6f2ff", "#8fdcc0", "#5cbf9e", "#ff9fc0"],
];

type Test = (x: number, y: number) => boolean;
/** x and y are measured from the middle; `d` shrinks the shape, for the border and frame inside it. */
const SHAPES: ((d: number) => Test)[] = [
  (d) => (x, y) => Math.hypot(x, y) <= 22 - d,
  (d) => (x, y) => Math.max(Math.abs(x), Math.abs(y)) <= 20.5 - d && Math.abs(x) + Math.abs(y) <= 36 - d * 1.6, // soft square
  (d) => (x, y) => Math.hypot(x, y) <= 20.6 - d + 1.3 * Math.cos(12 * Math.atan2(y, x)), // scalloped
  (d) => (x, y) => { // postage stamp
    const a = Math.abs(x), b = Math.abs(y), notch = (n: number) => (Math.floor(n + 22) % 4 < 2 ? 0 : 1.6);
    return d ? Math.max(a, b) <= 20.5 - d : a <= 21.5 - notch(y) && b <= 21.5 - notch(x);
  },
  (d) => (x, y) => Math.max(Math.abs(x), Math.abs(y)) <= 21 - d && Math.abs(x) + Math.abs(y) <= 30 - d * 1.4, // octagon
  (d) => (x, y) => Math.abs(x) <= 19 - d && y <= 21 - d && (y > -3 || Math.hypot(x, y + 3) <= 19 - d), // window arch
  (d) => (x, y) => Math.abs(x) <= 20 - d && y >= -20 + d && y <= 21 - d * 1.3 - Math.max(0, Math.abs(x) - 5) * 0.55, // rosette shield
];
/** Skies: which of the scene's first three colours goes where. */
const SKIES: ((x: number, y: number) => 1 | 2 | 3)[] = [
  (x, y) => (x % 6 === 1 && y % 6 === 1) || (x % 6 === 4 && y % 6 === 4) ? 3 : 1, // dots
  (_, y) => (y < 13 ? 1 : y < 20 ? 2 : 3), // bands
  (x, y) => (Math.floor(((Math.atan2(y - 26, x - 21.5) + Math.PI) / Math.PI) * 9) % 2 ? 1 : 2), // rays
  (x, y) => ((x >> 2) + (y >> 2)) % 2 ? 1 : 2, // gingham
  (x, y) => (x + y) % 8 < 4 ? 1 : 2, // candy stripes
  (x, y) => Math.hypot(x - 21.5, y - 20) < 13 ? 2 : (x * 7 + y * 13) % 41 === 0 ? 3 : 1, // big moon
];
/** Stripes stay on the front half: that is what makes it a quagga. */
const STRIPES: Test[] = [
  (x, y) => (y > 12 ? x % 3 === 0 : (x + y) % 3 === 0),
  (x) => x % 4 < 2,
  (x, y) => (y > 12 ? (x + y) % 4 === 0 : y % 3 === 0),
  (x, y) => (x - y + 60) % 4 === 0,
  (x, y) => (x + (y % 4 < 2 ? 0 : 2)) % 4 === 0,
];
/** A blossom in the colour of the frame. */
const BLOOM = BLOSSOM.map((r) => r.replace(/p/g, "6"));
const PROPS = [FLOWER, TULIP, HEART, STAR, BLOOM];

/** FNV-1a, then one well-mixed number per choice. */
function picker(id: string) {
  let h = 0x811c9dc5;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
  return (n: number) => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) % n;
  };
}

const made = new Map<string, Sticker>();
export function sticker(promptId: string): Sticker {
  const known = made.get(promptId);
  if (known) return known;
  const pick = picker(promptId);
  const [c, d, m, n] = COATS[pick(COATS.length)], scene = SCENES[pick(SCENES.length)];
  const shape = SHAPES[pick(SHAPES.length)], sky = SKIES[pick(SKIES.length)], stripes = STRIPES[pick(STRIPES.length)];
  const prop = PROPS[pick(PROPS.length)], side = pick(2), pose = pick(4), frame = pick(3), horizon = 31 + pick(3), shine = pick(5) === 0;

  const [edge, ring, inner] = [0, 3, frame === 1 ? 5 : 4].map(shape);
  const outline: Test = (x, y) => !(edge(x - 1, y) && edge(x + 1, y) && edge(x, y - 1) && edge(x, y + 1));
  let g: Grid = Array.from({ length: SIZE }, (_, y) => Array.from({ length: SIZE }, (_, x) => {
    const u = x + 0.5 - MID, v = y + 0.5 - MID;
    if (!edge(u, v)) return ".";
    if (outline(u, v)) return "8";
    if (!ring(u, v)) return "w";
    if (!inner(u, v)) return frame === 2 && (x + y) % 4 < 2 ? "3" : "6";
    const hill = horizon + Math.round(Math.sin(x / 5 + side * 2));
    return y > hill ? (y > hill + 1 ? "4" : "5") : String(sky(x, y));
  }).join(""));

  const body = paint(BODY, (x, y) => (y > 18 || (y > 16 && x > 4) ? "n" : (y <= 12 || x > 9) && (x < 18 || y < 6) && stripes(x, y) ? "d" : null));
  const head = paint(HEAD, (x, y) => (y > 5 && y < 12 && (x < 6 || x > 9 || y < 9) && stripes(Math.min(x, 15 - x), y) ? "d" : null));
  if (pose === 0) { // portrait in a ring of flowers
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 2 * Math.PI + 0.3, leaf = prop.length > 7 || i % 2 ? BLOOM : prop;
      g = stamp(g, leaf, Math.round(18.5 + 12.5 * Math.cos(a)), Math.round(18.5 + 12.5 * Math.sin(a)));
    }
    g = stamp(g, head, 14, 14);
  } else {
    const top = horizon + 6 - body.length;
    g = stamp(g, prop, side ? SIZE - 9 - prop[0].length : 9, 11);
    g = stamp(g, side ? mirrored(body) : body, side ? 7 : 9, top);
  }
  if (shine) for (const [x, y] of [[4, 15], [34, 25]]) g = stamp(g, SPARKLE, x, y);
  // Anything past the die cut is trimmed off.
  g = g.map((row, y) => [...row].map((ch, x) => {
    const u = x + 0.5 - MID, v = y + 0.5 - MID;
    return !edge(u, v) ? "." : outline(u, v) ? "8" : ch;
  }).join(""));

  const [s1, s2, s3, s4, s5, s6] = scene;
  const out = { grid: g, colors: { c, d, m, n, e: "#ffc9dc", h: m, t: n, 1: s1, 2: s2, 3: s3, 4: s4, 5: s5, 6: s6, 8: "#b9a3d6" } };
  made.set(promptId, out);
  return out;
}
