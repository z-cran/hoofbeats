"use client";
import { useState, useSyncExternalStore } from "react";
import { onSoundChange, setSound, soundOn, soundSupported } from "@/lib/sound";
import { Sprite } from "./Pixel";
import s from "./Sound.module.css";

const SPEAKER = ["....kk.....", "...kvk..k..", "kkkvvk...k.", "kvvvvk.k..k", "kvvvvk..k.k", "kvvvvk..k.k", "kvvvvk.k..k", "kkkVVk...k.", "...kVk..k..", "....kk....."];
const MUTED = ["....kk.....", "...kGk.....", "kkkggk.....", "kggggk.k.k.", "kggggk..k..", "kggggk..k..", "kggggk.k.k.", "kkkGGk.....", "...kGk.....", "....kk....."];

const never = () => () => {};
const useSound = () => useSyncExternalStore(onSoundChange, soundOn, () => false);

/** In the menu. */
export default function SoundToggle() {
  const on = useSound();
  const supported = useSyncExternalStore(never, soundSupported, () => true);
  if (!supported) return null;
  return <button className={s.toggle} onClick={() => setSound(!on)}><Sprite grid={on ? SPEAKER : MUTED} />Sound: {on ? "on" : "off"}</button>;
}

/** During a round. Players who never turned sound on do not see it. It takes up no space, so nothing below it moves. */
export function MuteButton() {
  const on = useSound();
  const [shown, setShown] = useState(false);
  if (on && !shown) setShown(true);
  if (!shown) return null;
  return (
    <div className={s.corner}>
      {/* Keeps focus in the answer box, so the phone keyboard stays open. */}
      <button type="button" className={s.mute} aria-label={on ? "Mute sound" : "Turn sound on"}
        onMouseDown={(e) => e.preventDefault()} onClick={() => setSound(!on)}><Sprite grid={on ? SPEAKER : MUTED} /></button>
    </div>
  );
}
