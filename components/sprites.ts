/**
 * All pixel art in the game, drawn by hand as text grids: one character is one pixel.
 * `half` grids are mirrored to make a front view. INK is the shared palette; "." is empty.
 */
export type Grid = string[];

export const INK: Record<string, string> = {
  k: "#4a3357", // outline
  w: "#ffffff", // white
  W: "#eadff2", // white in shade
  v: "#a78be0", // mascot stripes
  V: "#8a6bcb", // mascot stripes in shade
  g: "#b9a3d6", // mascot muzzle
  G: "#a18ac4", // muzzle in shade
  p: "#ff9fc0", // pink
  P: "#ffc9dc", // blush
  r: "#ec5f8f", // tongue, hearts
  m: "#8fdcc0", // mint
  M: "#5cbf9e", // mint in shade
  y: "#ffd970", // butter
  Y: "#f0b43c", // butter in shade
  s: "#8ec9f7", // sky blue
};

export const mirrored = (g: Grid) => g.map((r) => [...r].reverse().join(""));
const half = (rows: string): Grid => grid(rows).map((r) => r + [...r].reverse().join(""));
function grid(rows: string): Grid {
  const g = rows.trim().split("\n").map((r) => r.trim());
  if (g.some((r) => r.length !== g[0].length)) throw new Error(`Uneven sprite rows:\n${g.map((r) => `${r.length} ${r}`).join("\n")}`);
  return g;
}

/** Turns a grid into one SVG path per colour, merging horizontal runs. */
export function toPaths(g: Grid, colors: Record<string, string> = INK): { fill: string; d: string }[] {
  const out = new Map<string, string>();
  g.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const ch = row[x];
      let end = x + 1;
      while (row[end] === ch) end++;
      if (ch !== ".") {
        const fill = colors[ch] ?? INK[ch];
        out.set(fill, `${out.get(fill) ?? ""}M${x} ${y}h${end - x}v1h${x - end}z`);
      }
      x = end;
    }
  });
  return [...out].map(([fill, d]) => ({ fill, d }));
}

/* ---------- The mascot: a 34 x 45 front view, in layers so each part can move ---------- */

export const MASCOT_W = 34, MASCOT_H = 45;

export const EAR = grid(`
..kk....
.kvvk...
kvvvvk..
kvvpwwk.
kvppwwk.
kwppppwk
kwwpppwk
.kwwppwk
.kwwwwwk
..kwwwwk
...kkwwk`);
/** Stands straight up between the ears, striped like the rest of the coat. */
export const MANE = half(`
....kk
..k.kv
.kwkvv
.kwwvv
kvwwvw
kvvwvw
kwvwvv
kwvwwv
kwwvwv
.kwvwv
..kvwv
...vwv
....wv`);
export const HEAD_FRONT = half(`
.........kkkkkkk
.......kkwwwwwww
......kwwwwwwwww
.....kwwwwwwwwww
.....kwwvvvwwwww
.....kvvvwwwwwww
.....kwwwwwwwwww
.....kwwwwwwwwww
.....kwvvwwwwwww
.....kvvwwwwwwww
.....kwwwwwwwwww
.....kwvwwwwwwww
.....kvvwwwwwwww
......kwwwwggggg
......kwwggggggg
......kwgggggggg
......kggggggggg
......kggggggggg
......kggggggggg
......kGgggggggg
.......kGGgggggg
........kkkkkkkk`);
export const TORSO = half(`
..........kwwwww
.........kvvwwww
........kwwvvwww
........kwwwwwww
.......kvvwwwwww
.......kwvvvwwww
.......kwwwwwwww
.......kvvwwwwww
.......kwvvwwwkk`);
export const LEG = grid(`
kwwwwwk
kvvvvwk
kwwwwwk
kVVVVVk
kVVVVVk
kkkkkkk`);
/** A front leg thrown in the air. */
export const ARM = grid(`
..kkkk..
.kVVVVk.
.kVVVVk.
.kwwwwk.
.kvvvwk.
.kwwwvk.
..kvvwwk
..kwwvvk
...kwwwk`);
/** A hoof resting on the edge of a card. */
export const HOOF = grid(`
.kkkkkk.
kwwwwwwk
kVVVVVVk
kVVVVVVk
.kkkkkk.`);
export const STETHOSCOPE = grid(`
MM..........MM
.MM........MM.
..MM......MM..
...MMMMMMMM...
......MM......
......MM......
.....kkkk.....
....kyyyyk....
....kywyyk....
.....kkkk.....`);
/** Tufted tail, two frames swapped to swish. */
export const TAIL = [grid(`
.........
.........
kkkk.....
wvwwkk...
kkvwwvk..
..kkwwk..
...kvvk..
..kkwwkk.
..kVVVVk.
..kVVVVk.
..kVVVk..
...kkk...`), grid(`
.....kkk.
....kVVVk
...kVVVVk
...kVVVVk
...kkwwk.
...kvvk..
..kwwwk..
kkwvvk...
wwwkk....
kkk......
.........
.........`)];

/* Faces. Placed on the left eye; the right eye reuses the same grid so highlights match. */
export const EYES = {
  open: grid(`
.kk.
kwwk
kwkk
kkkk
.kk.`),
  /** Looking down at what is being typed. */
  down: grid(`
.kk.
kkkk
kwwk
kwkk
.kk.`),
  blink: grid(`
....
....
....
k..k
.kk.`),
  happy: grid(`
....
.kk.
k..k
k..k
....`),
  star: grid(`
..Y..
.YyY.
YywyY
.YyY.
.Y.Y.`),
  /** Extra shine, close to tears. */
  worried: grid(`
.kk.
kwwk
kwkk
kkwk
.kk.`),
};
/** Slanted up toward the middle: concern, not anger. */
export const BROW = grid(`
..kk
kk..`);
export const NOSTRILS = grid(`
kk......kk
kk......kk`);
export const MOUTH = {
  smile: grid(`
k..kk..k
.kk..kk.`),
  open: grid(`
kkkkkkkk
.krrrrk.
..krrk..
...kk...`),
  wobble: grid(`
........
.kk..kk.
k..kk..k`),
  small: grid(`
........
...kk...
..k..k..`),
  oh: grid(`
...kk...
..krrk..
...kk...`),
};
export const BLUSH = grid(`
PPP
PPP`);
export const HAT = grid(`
.....yy.....
....kyyk....
....kppk....
...kppppk...
...kwwppk...
..kppwwppk..
..kpppppwk..
.kwwpppppwk.
.kkkkkkkkkk.`);

/* ---------- Small props ---------- */

export const HEART = grid(`
.kk.kk.
krpkrrk
kprrrrk
krrrrrk
.krrrk.
..krk..
...k...`);
export const STAR = grid(`
....k....
...kyk...
kkkkykkkk
kyywyyyYk
.kyyyyYk.
.kyyyyYk.
.kyYkYYk.
.kkk.kkk.`);
export const SPARKLE = grid(`
..w..
..w..
wwyww
..w..
..w..`);
export const SWEAT = grid(`
..k..
.ksk.
ksssk
kswsk
.kkk.`);
export const QUESTION = grid(`
.kkkk.
kyyyyk
kykkyk
.kkyyk
.kyyk.
.kkkk.
.kyyk.
.kkkk.`);
export const CLOUD = grid(`
.........wwwwww...............
.......wwwwwwwwww.............
......wwwwwwwwwwww..wwww......
...wwwwwwwwwwwwwwwwwwwwwww....
..wwwwwwwwwwwwwwwwwwwwwwwww...
.wwwwwwwwwwwwwwwwwwwwwwwwwwww.
wwwwwwwwwwwwwwwwwwwwwwwwwwwwww
.wwwwwwwwwwwwwwwwwwwwwwwwwwww.`);
/** Worn by the ear. */
export const BLOSSOM = grid(`
..kkk..
.kpppk.
kppyppk
kpyYypk
kppyppk
.kpppk.
..kkk..`);
export const FLOWER = grid(`
.pp.pp.
.ppypp.
..pyp..
.ppMpp.
...M...
.M.M.M.
..MMM..`);
export const TULIP = grid(`
.y.y.
.yyy.
.yYy.
..M..
M.M..
.MM.M
..MM.`);
/** The print a hoof leaves. `f` is filled in by the caller. */
export const HOOFPRINT = half(`
.....fff
...fffff
..ffffff
.fffffff
.ffff.ff
.fff...f
.fff....
.ffff...
.ffff...
..fff...
..ff....`);

/* ---------- Tier animals ---------- */

type Coat = Record<string, string>;
export type Animal = "horse" | "painted" | "mule" | "zebra" | "okapi" | "quagga";
/** c coat, d second coat colour, m mane, n muzzle, e ear lining, h hooves, t tail */
export const COATS: Record<Animal, Coat> = {
  horse: { c: "#d9966a", d: "#ffffff", m: "#8a5647", n: "#f6cfae", e: "#ffc9dc", h: "#8a5647", t: "#8a5647" },
  painted: { c: "#fff7ee", d: "#d9966a", m: "#d9966a", n: "#ffc9c4", e: "#ffc9dc", h: "#8a5647", t: "#d9966a" },
  mule: { c: "#b5a5b8", d: "#8b7a92", m: "#6f5d78", n: "#f3e9ee", e: "#ffc9dc", h: "#6f5d78", t: "#6f5d78" },
  zebra: { c: "#ffffff", d: "#4a3357", m: "#4a3357", n: "#a08fb0", e: "#ffc9dc", h: "#4a3357", t: "#4a3357" },
  okapi: { c: "#9a5a66", d: "#ffffff", m: "#713f50", n: "#f3dfd6", e: "#ffc9dc", h: "#713f50", t: "#713f50" },
  quagga: { c: "#f3bd6f", d: "#94583f", m: "#94583f", n: "#ffe9c9", e: "#ffc9dc", h: "#94583f", t: "#fff2dc" },
};

const HEAD = half(`
........
..kk....
.kcck.kk
.kcekkmm
.kceckmm
..kcccmm
..kccccm
..kccccc
..kcwkcc
..kckkcc
..kccccc
...kcccc
...knnnn
...knnnn
...knknn
....kkkk`);
const LONG_EARS = grid(`
.kkk........kkk.
.kck........kck.
.kek........kek.
.kek........kek.
.keck.mmmm.kcek.`);

const BODY = grid(`
................kk..kk......
...............kcck.kcck....
.............kkkcek.kcek....
............kmmmcckkkcck....
...........kmmmmcccccccck...
...........kmmmccccccccck...
...........kmmcccccccccck...
...........kmmcccccwkcccck..
...........kmmccccckkccccck.
...........kmmcccccccccnnnnk
...........kmmcccccccPnnnnnk
....kkkkkkkkmmccccccccnnnknk
...kccccccccmmcccccccknnnnk.
.kkcccccccccccccccckkkkkkk..
kttkccccccccccccccck........
kttkccccccccccccccck........
kttkccccccccccccccck........
kttkccccccccccccccck........
.kk.kccccccccccccck.........
....kcccckkkkkccccck........
....kcckcck.kcckcck.........
....kcckcck.kcckcck.........
....khhkhhk.khhkhhk.........
....kkkkkkk.kkkkkkk.........`);

const MULE_EARS = grid(`
.kkk..kkk
.kckk.kckk
kkcek.kcek`.replace(/^(.{9})$/gm, "$1."));
const paint = (g: Grid, on: (x: number, y: number) => string | null) =>
  g.map((row, y) => [...row].map((ch, x) => (ch === "c" ? on(x, y) ?? ch : ch)).join(""));
const stamp = (g: Grid, top: Grid, ox = 0, oy = 0) =>
  g.map((row, y) => [...row].map((ch, x) => { const t = top[y - oy]?.[x - ox]; return t && t !== "." ? t : ch; }).join(""));
const spot = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) =>
  ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;

export const ANIMAL_HEAD: Record<Animal, Grid> = {
  horse: paint(HEAD, (x, y) => (y > 6 && (x === 7 || x === 8) ? "d" : null)),
  painted: paint(HEAD, (x, y) => (spot(x, y, 4, 8, 3, 4) || (x > 10 && y < 6) ? "d" : null)),
  mule: stamp(HEAD, LONG_EARS),
  zebra: paint(HEAD, (x, y) => ((y === 6 && x > 5 && x < 10) || (y === 7 && (x < 5 || x > 10)) || (y === 8 && (x === 7 || x === 8)) || (y === 10 && (x < 6 || x > 9)) || (y === 11 && (x === 7 || x === 8)) ? "d" : null)),
  okapi: paint(HEAD, (x, y) => (y > 7 && (x < 6 || x > 9) ? "n" : null)),
  quagga: paint(HEAD, (x, y) => ((y === 6 && x > 5 && x < 10) || (y === 7 && (x < 5 || x > 10)) || (y === 9 && (x === 7 || x === 8)) ? "d" : null)),
};
export const ANIMAL_BODY: Record<Animal, Grid> = {
  horse: paint(BODY, (x, y) => (y > 19 || (x > 20 && y > 5 && y < 9) ? "d" : null)),
  painted: paint(BODY, (x, y) => (spot(x, y, 7, 14, 3.4, 2.6) || spot(x, y, 16, 17, 3, 2.4) || spot(x, y, 19, 6, 3, 3) || (y > 19 && x < 8) ? "d" : null)),
  mule: stamp(["............................", "............................", ...paint(BODY, (x, y) => (y > 19 ? "d" : null))], MULE_EARS, 14, 0),
  zebra: paint(BODY, (x, y) => ((y > 18 ? y % 2 === 0 : y > 12 ? (x + (y > 15 ? 1 : 0)) % 3 === 0 : (x + y) % 3 === 0 && (x < 18 || y < 6)) ? "d" : null)),
  okapi: paint(BODY, (x, y) => (y > 16 && (x < 9 || y > 18) ? (y % 2 ? "d" : null) : x > 17 && y > 6 ? "n" : null)),
  quagga: paint(BODY, (x, y) => (y > 18 || (y > 16 && x > 4) ? "n" : y > 12 ? (x > 9 && x % 3 === 0 ? "d" : null) : (x + y) % 3 === 0 && (x < 18 || y < 6) ? "d" : null)),
};
/** A missed round earns a small rain cloud. */
export const RAIN = grid(`
................
................
......kkkk......
....kkwwwwk.....
...kwwwwwwwkk...
..kkwwwwwwwwwk..
.kwwwwwwwwwwwwk.
.kwwkwwwwwwkwwk.
.kWwkwwkkwwkwWk.
.kWWWWWWWWWWWWk.
..kkkkkkkkkkkk..
................
...s....s....s..
..ss...ss...ss..
................
................`);

