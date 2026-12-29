import type { CSSProperties } from "react";
import { TIER_IDS, type Tier } from "@/lib/tiers";
import { Px, Sprite } from "./Pixel";
import {
  ARM, BLOSSOM, BLUSH, BROW, CLOUD, EAR, EYES, FLOWER, HAT, HEAD_FRONT, HEART, LEG, MANE, MASCOT_H, MASCOT_W, mirrored, MOUTH,
  NOSTRILS, QUESTION, SPARKLE, STAR, STETHOSCOPE, SWEAT, TAIL, TORSO, TULIP,
} from "./sprites";

export type Mood = "idle" | "alert" | "curious" | "worried" | "happy" | "cheer" | "wow" | "console";
type Look = { eyes: keyof typeof EYES; mouth: keyof typeof MOUTH; brow?: boolean; arms?: boolean };

const LOOKS: Record<Mood, Look> = {
  idle: { eyes: "open", mouth: "smile" },
  alert: { eyes: "down", mouth: "smile" },
  curious: { eyes: "open", mouth: "oh" },
  worried: { eyes: "worried", mouth: "wobble", brow: true },
  happy: { eyes: "happy", mouth: "smile" },
  cheer: { eyes: "happy", mouth: "open", arms: true },
  wow: { eyes: "star", mouth: "open", arms: true },
  console: { eyes: "open", mouth: "small", brow: true },
};
const EAR_R = mirrored(EAR), ARM_R = mirrored(ARM), BROW_R = mirrored(BROW);

/** How the mascot takes a round, from a nod for a Horse to stars in its eyes for a Quagga. */
export const moodFor = (tier: Tier | null): Mood =>
  tier === null ? "console" : tier === "quagga" ? "wow" : tier === "zebra" || tier === "okapi" ? "cheer" : "happy";

/** The Hoofbeats zebra: lilac stripes, a pink flower and a stethoscope set it apart from the Zebra tier. */
export default function Mascot({ mood, hat = false }: { mood: Mood; hat?: boolean }) {
  const look = LOOKS[mood], eyes = EYES[look.eyes], wide = eyes[0].length === 5;
  const gaze = mood === "alert" ? 15 : 14;
  const blinks = look.eyes !== "happy" && look.eyes !== "star";
  return (
    <svg className={`px mascot is-${mood}`} viewBox={`0 0 ${MASCOT_W} ${MASCOT_H}`} aria-hidden="true"
      style={{ "--w": MASCOT_W, "--h": MASCOT_H } as CSSProperties}>
      <Px grid={TAIL[0]} x={24} y={32} className="tail-a" />
      <Px grid={TAIL[1]} x={24} y={29} className="tail-b" />
      <Px grid={TORSO} y={30} />
      <Px grid={LEG} x={8} y={39} className="leg-l" />
      <Px grid={LEG} x={17} y={39} className="leg-r" />
      <Px grid={STETHOSCOPE} x={9} y={30} />
      <g className="head">
        <Px grid={EAR} x={1} y={1} className="ear-l" />
        <Px grid={EAR_R} x={23} y={1} className="ear-r" />
        <Px grid={HEAD_FRONT} y={8} />
        <Px grid={MANE} x={10} className="mane" />
        {hat && <Px grid={HAT} x={10} y={-7} />}
        <Px grid={BLUSH} x={7} y={19} /><Px grid={BLUSH} x={22} y={19} />
        <g className={blinks ? "eyes" : undefined}>
          <Px grid={eyes} x={wide ? 8 : 9} y={gaze} /><Px grid={eyes} x={19} y={gaze} />
        </g>
        {blinks && <g className="lids"><Px grid={EYES.blink} x={9} y={14} /><Px grid={EYES.blink} x={19} y={14} /></g>}
        {look.brow && <><Px grid={BROW} x={10} y={11} /><Px grid={BROW_R} x={18} y={11} /></>}
        <Px grid={NOSTRILS} x={11} y={23} />
        <Px grid={MOUTH[look.mouth]} x={12} y={look.brow ? 25 : 26} />
        <Px grid={BLOSSOM} x={22} y={6} />
      </g>
      {look.arms && <><Px grid={ARM} y={17} className="arm-l" /><Px grid={ARM_R} x={24} y={17} className="arm-r" /></>}
      {mood === "worried" && <Px grid={SWEAT} x={1} y={14} className="sweat" />}
      {mood === "curious" && <Px grid={QUESTION} x={29} y={14} className="bob" />}
      {mood === "console" && <Px grid={HEART} x={28} y={15} className="bob" />}
    </svg>
  );
}

const BITS = [HEART, STAR, SPARKLE];
/** Hearts and stars that fly out behind the mascot. Rarer tiers get more. */
export function Burst({ tier }: { tier: Tier }) {
  const count = [0, 2, 4, 6, 9, 14][TIER_IDS.indexOf(tier)];
  return (
    <div className="burst" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = Math.PI * (0.02 + (0.96 * (i + 0.5)) / count);
        return <span key={i} style={{ "--dx": -Math.cos(angle), "--dy": -Math.sin(angle), "--i": i % 4 } as CSSProperties}><Sprite grid={BITS[i % 3]} /></span>;
      })}
    </div>
  );
}

const PASTELS = ["#ff9fc0", "#ffd970", "#8fdcc0", "#8ec9f7", "#a78be0"];
export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 5) % 100}%`, background: PASTELS[i % 5], animationDelay: `${-((i * 0.77) % 5)}s` }} />)}
    </div>
  );
}

export function Clouds() {
  return <div className="clouds" aria-hidden="true">{[0, 1, 2].map((i) => <Sprite key={i} grid={CLOUD} />)}</div>;
}

const MEADOW = [[4, FLOWER], [14, TULIP], [26, FLOWER], [72, TULIP], [83, FLOWER], [94, TULIP]] as const;
/** A strip of pixel grass, with whatever stands on it. */
export function Meadow({ children }: { children?: React.ReactNode }) {
  return (
    <div className="meadow" aria-hidden="true">
      {MEADOW.map(([left, grid]) => <span key={left} className="flower" style={{ left: `${left}%` }}><Sprite grid={grid} /></span>)}
      {children}
    </div>
  );
}
