import { load, store } from "./progress.ts";
import type { Tier } from "./tiers.ts";

export type Cue = "start" | "tick" | "suggest" | "reject" | "accept" | "miss" | "finish";

/** One soft note. `to` slides the pitch, which is what makes a tap sound like a hoof. */
type Note = { at: number; freq: number; to?: number; length: number; gain: number; type?: OscillatorType };

const tap = (at: number, freq: number, gain = 0.16): Note[] => [
  { at, freq, to: freq * 0.6, length: 0.09, gain, type: "triangle" },
  { at, freq: freq * 2.4, to: freq * 1.7, length: 0.035, gain: gain * 0.35 },
];
/** A bell: a sine with a quiet, shorter octave on top. */
const bell = (at: number, freq: number, length: number, gain = 0.11): Note[] => [
  { at, freq, length, gain },
  { at, freq: freq * 2, length: length * 0.6, gain: gain * 0.25 },
];
const C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99, A5 = 880, C6 = 1046.5, D6 = 1174.66, E6 = 1318.51, G6 = 1567.98, C7 = 2093;
/** Rarer animals climb higher, with more notes. */
export const CHIMES: Record<Tier, number[]> = {
  horse: [C5, E5],
  painted: [C5, D5, E5],
  mule: [C5, E5, G5],
  zebra: [C5, E5, G5, C6],
  okapi: [E5, G5, A5, C6, E6],
  quagga: [E5, G5, C6, D6, E6, G6, C7],
};
const run = (notes: number[], from: number, step: number, ring: number) =>
  notes.flatMap((freq, i) => bell(from + i * step, freq, i === notes.length - 1 ? ring : 0.28));

export function notesFor(name: Cue, tier: Tier = "horse"): Note[] {
  switch (name) {
    case "start": return [tap(0, 430), tap(0.12, 340), tap(0.3, 430), tap(0.42, 340)].flat();
    case "tick": return [{ at: 0, freq: 740, to: 620, length: 0.05, gain: 0.05 }];
    case "suggest": return [...bell(0, E5, 0.2, 0.08), ...bell(0.12, A5, 0.35, 0.08)];
    case "reject": return [...tap(0, 300, 0.12), ...tap(0.11, 260, 0.1)];
    case "accept": return [...tap(0, 430, 0.1), ...run(CHIMES[tier], 0.07, 0.085, 0.6)];
    // Steps down, then settles on a warm chord: "never mind", not a buzzer.
    case "miss": return [...bell(0, 440, 0.35, 0.09), ...bell(0.18, 392, 0.4, 0.09), ...bell(0.36, 329.63, 0.8, 0.08), ...bell(0.36, 261.63, 0.8, 0.07)];
    case "finish": return [...[0, 0.1, 0.2, 0.4, 0.5, 0.6].flatMap((at, i) => tap(at, i % 3 === 2 ? 430 : 350, 0.12)),
      ...run([C5, E5, G5], 0.8, 0.1, 0.9), ...bell(1.1, C6, 1, 0.1)];
  }
}

/** Schedules a sound and returns the gain it plays through, so a newer sound can fade it out. */
export function schedule(ctx: BaseAudioContext, name: Cue, tier?: Tier, start = ctx.currentTime + 0.01): GainNode {
  const bus = ctx.createGain();
  bus.connect(ctx.destination);
  const notes = notesFor(name, tier);
  let playing = notes.length;
  for (const { at, freq, to, length, gain, type = "sine" } of notes) {
    const from = start + at, end = from + length;
    const osc = ctx.createOscillator(), level = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, from);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, end);
    // Every note starts and ends at silence. A sudden jump would be heard as a click.
    level.gain.setValueAtTime(0, from);
    level.gain.linearRampToValueAtTime(gain, from + 0.006);
    level.gain.exponentialRampToValueAtTime(0.0002, end);
    level.gain.linearRampToValueAtTime(0, end + 0.01);
    osc.connect(level).connect(bus);
    osc.onended = () => { if (--playing === 0) bus.disconnect(); };
    osc.start(from);
    osc.stop(end + 0.02);
  }
  return bus;
}

/* ---------- On or off, remembered on this device ---------- */

const KEY = "hoofbeats:sound";
let on: boolean | null = null;
const listeners = new Set<() => void>();
const context = () => {
  const w = globalThis as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
  return w.AudioContext ?? w.webkitAudioContext;
};
export const soundSupported = () => Boolean(context());
export const soundOn = () => (on ??= load<unknown>(KEY, false) === true && soundSupported());
export function onSoundChange(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; }

/** Call from a click. Turning sound on plays a sample. */
export function setSound(value: boolean) {
  on = value && soundSupported();
  store(KEY, on);
  listeners.forEach((f) => f());
  if (on) { unlock(); cue("accept", "zebra"); }
  else { hush(); quietly(() => audio?.suspend()); }
}

/* ---------- Playing ---------- */

let audio: AudioContext | null = null;
let current: GainNode | null = null;
let last = { name: "", at: -Infinity };

/** Sound is a nicety: no failure in it may reach the game. */
function quietly(action: () => unknown) {
  try { const r = action(); if (r instanceof Promise) r.catch(() => {}); } catch { /* play on in silence */ }
}

/** Browsers, iOS Safari above all, only let audio start inside a tap or key press. */
function unlock() {
  quietly(() => {
    const Context = context();
    if (!soundOn() || !Context || navigator.userActivation?.isActive === false) return;
    if (!audio) {
      // Mix with the player's own music instead of stopping it, and respect the silent switch.
      const { audioSession } = navigator as { audioSession?: { type: string } };
      if (audioSession) audioSession.type = "ambient";
      audio = new Context();
    }
    // Also covers iOS pausing audio for a call or a switch to another app.
    if (audio.state !== "running") return audio.resume();
  });
}
if (typeof document !== "undefined") {
  // Capture runs before the game's own handlers, so the tap that starts a round can already be heard.
  for (const type of ["pointerup", "touchend", "click", "keydown"]) document.addEventListener(type, unlock, { capture: true, passive: true });
}

function hush() {
  const [ctx, bus] = [audio, current];
  current = null;
  if (ctx && bus) quietly(() => { bus.gain.setValueAtTime(1, ctx.currentTime); bus.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.03); });
}

/** Called by the game at each moment that could make a sound. */
export function cue(name: Cue, tier?: Tier) {
  quietly(() => {
    const ctx = audio, asked = performance.now();
    if (!ctx || !soundOn() || document.hidden) return;
    if (last.name === name && asked - last.at < 70) return;
    last = { name, at: asked };
    // One sound at a time, so quick repeats cannot pile up and get loud.
    const play = () => quietly(() => { hush(); current = schedule(ctx, name, tier); });
    if (ctx.state === "running") return play();
    // Still waking up from this tap. If waking takes long, the moment has passed.
    return Promise.resolve(ctx.resume()).then(() => { if (soundOn() && last.at === asked && performance.now() - asked < 500) play(); });
  });
}
