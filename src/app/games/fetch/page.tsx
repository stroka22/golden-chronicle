import { FetchGame } from "@/components/games/fetch-game";
import { GamePage, panelClass } from "@/components/games/game-page";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "A 30-second browser game: steer a simple vector golden across the yard and reach the ball as it rolls to rest. Keyboard, touch, and pause support, best score saved locally.";
export const metadata = toolMetadata("Fetch", description, "/games/fetch");

export default function FetchPage() {
  return (
    <GamePage title="Fetch" description={description} path="/games/fetch">
      <FetchGame />
      <section className={panelClass} aria-labelledby="fetch-how-heading">
        <h2 id="fetch-how-heading" className="text-2xl">How to play</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          <li>Press Start the round. A ball drops into the yard, bounces off the edges briefly, and rolls to rest.</li>
          <li>Move the golden with the arrow keys or W, A, S, D, or press and hold anywhere on the yard to steer toward your finger or pointer.</li>
          <li>Reach the ball to catch it: one catch, one point. A new ball drops in right after.</li>
          <li>The round lasts 30 seconds. Escape pauses and resumes, and the Pause button does the same.</li>
          <li>Your best catch count is saved in this browser.</li>
        </ul>
        <p className="mt-3 leading-7">
          The yard is drawn as vector shapes in the site’s palette — no images, no audio, and nothing to download. The game runs on requestAnimationFrame with delta-time stepping, scales to your screen and device pixel ratio, and cleans itself up when you navigate away.
          With reduced motion enabled on your device, the ball moves more gently and catch particles are dropped, but the round plays the same way.
        </p>
      </section>
    </GamePage>
  );
}
