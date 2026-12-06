import { MemoryMatch } from "@/components/games/memory-match";
import { GamePage, panelClass } from "@/components/games/game-page";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "A pairs game with hand-drawn Golden icons: flip two cards at a time, find every pair, and try to beat your best moves and time per difficulty.";
export const metadata = toolMetadata("Memory match", description, "/games/memory-match");

export default function MemoryMatchPage() {
  return (
    <GamePage title="Memory match" description={description} path="/games/memory-match">
      <MemoryMatch />
      <section className={panelClass} aria-labelledby="memory-how-heading">
        <h2 id="memory-how-heading" className="text-2xl">How to play</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          <li>Pick a difficulty: easy is a 4 × 3 grid with 6 pairs; medium is 4 × 4 with 8 pairs.</li>
          <li>Every card is a button. Flip two per turn with a tap, a click, or Tab and Enter. Matching pairs stay face up.</li>
          <li>Each turn of two cards counts as one move, win by finishing in as few moves as you can. The timer starts on your first flip.</li>
          <li>Your best result per difficulty (fewest moves, then fastest time) is saved in this browser.</li>
        </ul>
        <p className="mt-3 leading-7">
          The deck is shuffled with a Fisher–Yates shuffle using random numbers from your device’s <code>crypto.getRandomValues</code> (falling back to <code>Math.random</code>), always after you press Deal — so the initial page is identical for everyone and there are no surprises between server and browser rendering.
        </p>
      </section>
      <section className={panelClass} aria-labelledby="memory-cards-heading">
        <h2 id="memory-cards-heading" className="text-2xl">About the card faces</h2>
        <p className="mt-3 leading-7">
          There are no dog photographs in this project, and we do not use stock or generated images, so the cards show eight simple icons drawn for this site in its own palette: a paw print, a bone, a tennis ball, a food bowl, a leash, a collar tag, a dog house, and a water drop.
        </p>
        <p className="mt-3 leading-7">
          The game is built to switch to real photographs automatically if Leo’s photo collection ever holds enough entries (six for easy, eight for medium). Until then, it plays with the icons. If your device is set to reduced motion, the card flip becomes an instant swap instead of an animation.
        </p>
      </section>
    </GamePage>
  );
}
