import Link from "next/link";
import SoundToggle from "./SoundToggle";

/** Links to everything outside today's game. Not shown during a round. Shuffle games leave out Shuffle and offer their own way to deal again. */
export default function Menu({ shuffle = true }: { shuffle?: boolean }) {
  return (
    <nav className="menu" aria-label="More">
      {shuffle && <Link className="button" href="/?shuffle=1">Shuffle</Link>}
      <Link className="button" href="/past">Past days</Link>
      <Link className="button" href="/quaggas">Quagga collection</Link>
      <Link className="button" href="/wardrobe">Zebra outfits</Link>
      <Link className="button" href="/stats">My stats</Link>
      <SoundToggle />
    </nav>
  );
}
