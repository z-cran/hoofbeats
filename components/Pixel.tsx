import type { CSSProperties } from "react";
import type { Tier } from "@/lib/tiers";
import { ANIMAL_BODY, ANIMAL_HEAD, COATS, HOOFPRINT, RAIN, toPaths, type Grid } from "./sprites";

type Colors = Record<string, string>;
type ByColor = Map<Colors | undefined, ReturnType<typeof toPaths>>;
const cache = new WeakMap<Grid, ByColor>();
function paths(grid: Grid, colors?: Colors) {
  const byColor: ByColor = cache.get(grid) ?? new Map();
  cache.set(grid, byColor);
  if (!byColor.has(colors)) byColor.set(colors, toPaths(grid, colors));
  return byColor.get(colors)!;
}

/** One grid placed inside an <svg>. Position sits on the outer group so CSS can animate the inner one. */
export function Px({ grid, x = 0, y = 0, colors, className }: { grid: Grid; x?: number; y?: number; colors?: Colors; className?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}><g className={className}>
      {paths(grid, colors).map((p) => <path key={p.fill} fill={p.fill} d={p.d} />)}
    </g></g>
  );
}

/** Decorative sprite. Drawn at --px screen pixels per art pixel, which the stylesheet keeps to whole numbers. */
export function Sprite({ grid, colors, className = "" }: { grid: Grid; colors?: Colors; className?: string }) {
  const w = grid[0].length, h = grid.length;
  return (
    <svg className={`px ${className}`} viewBox={`0 0 ${w} ${h}`} style={{ "--w": w, "--h": h } as CSSProperties} aria-hidden="true">
      <Px grid={grid} colors={colors} />
    </svg>
  );
}

/** A tier's animal. A missed round is a rain cloud. */
export function Animal({ kind, full = false, className }: { kind: Tier | "miss"; full?: boolean; className?: string }) {
  if (kind === "miss") return <Sprite grid={RAIN} className={className} />;
  return <Sprite grid={(full ? ANIMAL_BODY : ANIMAL_HEAD)[kind]} colors={COATS[kind]} className={className} />;
}

const PALE = { f: "#cbbbe6" }, BRIGHT = { f: "#d6407a" };
export const Hoofprint = ({ current }: { current: boolean }) => <Sprite grid={HOOFPRINT} colors={current ? BRIGHT : PALE} />;
