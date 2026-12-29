import Mascot, { Clouds, Meadow } from "./Mascot";

/** What the game is and who it is for, kept beside the review notice. */
export function AboutLine() {
  return (
    <>
      <p>Hoofbeats is a free learning game for vet and vet tech students, and anyone still learning. There’s a short note on every answer, and no account to make.</p>
      <p className="fine">Prototype. Answers have not been reviewed by a veterinarian. This is a game, not clinical guidance.</p>
    </>
  );
}

export function Tagline() {
  return <p className="lede">Most people think horses. You’re after zebras.</p>;
}

/** The home page before the game is ready. It is in the HTML itself, so search engines and link previews have something to read. */
export default function Welcome() {
  return (
    <main className="intro">
      <div className="sky" aria-hidden="true"><Clouds /><Mascot mood="idle" /><Meadow /></div>
      <div className="intro-copy">
        <h1>Hoofbeats</h1>
        <Tagline />
        <p>Seven veterinary prompts a day, 45 seconds each. Any correct answer scores, and rarer answers score more.</p>
        <p role="status">Loading prompts…</p>
        <noscript><p><b>Hoofbeats needs JavaScript.</b> Turn it on in your browser to play.</p></noscript>
        <AboutLine />
      </div>
    </main>
  );
}
