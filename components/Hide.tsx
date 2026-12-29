import type { Tier } from "@/lib/tiers";

type Kind = Tier | "miss" | "empty";
const W = 60, H = 160;

/** One wavy stripe across the hide: thick at one edge, tapering toward the other. */
function stripe(y: number, thick: number, seed: number) {
  const bend = 9 * Math.sin(seed * 2.3 + y), flip = Math.sin(y * 1.7 + seed) > 0;
  const l = thick * (flip ? 1 : 0.3), r = thick * (flip ? 0.3 : 1);
  return `M0 ${y}C20 ${y + bend} 40 ${y - bend} ${W} ${y}V${y + r}C40 ${y - bend + thick} 20 ${y + bend + thick} 0 ${y + l}Z`;
}

/** A strip of animal hide. Each round earns one, patterned by tier. */
export default function Hide({ kind, seed = 0 }: { kind: Kind; seed?: number }) {
  const rows = (step: number) => Array.from({ length: Math.ceil(H / step) + 1 }, (_, i) => i * step);
  return (
    <svg className={`hide hide-${kind}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <rect width={W} height={H} className="coat" />
      {kind === "painted" && [[14, 28, 22, 26], [48, 74, 24, 20], [10, 118, 20, 24], [50, 146, 18, 16]].map(([x, y, rx, ry]) =>
        <ellipse key={y} cx={x + (seed % 3) * 4} cy={y} rx={rx} ry={ry} className="mark" transform={`rotate(${seed * 17 + y} ${x} ${y})`} />)}
      {kind === "mule" && <path className="mark" d={`M${W / 2 - 4} 0h8l-2 ${H}h-4ZM0 44Q30 38 60 44V52Q30 46 0 52Z`} />}
      {kind === "zebra" && rows(17).map((y) => <path key={y} className="mark" d={stripe(y, 10, seed)} />)}
      {kind === "okapi" && rows(11).filter((y) => y > 66).map((y) => <path key={y} className="mark" d={stripe(y, 5, seed)} />)}
      {kind === "quagga" && rows(15).map((y) => <path key={y} className="mark" d={stripe(y, 10 * Math.max(0, 1 - y / 125), seed)} />)}
    </svg>
  );
}
