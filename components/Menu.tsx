import Link from "next/link";
import SoundToggle from "./SoundToggle";

/** Links to everything outside today's game. Not shown during a round. */
export default function Menu() {
  return (
    <nav className="menu" aria-label="More">
      <Link className="button" href="/past">Past days</Link>
      <Link className="button" href="/quaggas">Quagga collection</Link>
      <Link className="button" href="/wardrobe">Zebra outfits</Link>
      <Link className="button" href="/stats">My stats</Link>
      <SoundToggle />
    </nav>
  );
}
