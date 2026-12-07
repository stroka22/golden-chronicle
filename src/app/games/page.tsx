import Link from "next/link";
import { GamePage, panelClass, textLinkClass } from "@/components/games/game-page";
import { ResetScores } from "@/components/games/reset-scores";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Three small Golden games — daily trivia, memory match, and fetch. Scores stay in this browser: no accounts and no leaderboards.";
export const metadata = toolMetadata("Golden games", description, "/games");

const cards = [
  {
    href: "/games/daily-trivia",
    title: "Daily Golden trivia",
    detail: "Five questions a day from a verified fact bank, chosen by your local date. Explanations and sources with every answer.",
    icon: "question",
  },
  {
    href: "/games/memory-match",
    title: "Memory match",
    detail: "Flip cards two at a time and find the pairs. Six pairs on easy, eight on medium, with best scores per difficulty.",
    icon: "cards",
  },
  {
    href: "/games/fetch",
    title: "Fetch",
    detail: "A 30-second round of steering a simple golden to the ball. Keyboard, touch, and pause support.",
    icon: "ball",
  },
];

function GameIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    question: <><path d="M16 5a7 7 0 0 1 7 7c0 3-2 4.5-3.5 5.5S17 20 17 22" /><path d="M16 27h.1" /></>,
    cards: <><rect x="4" y="6" width="13" height="16" rx="2" /><rect x="15" y="11" width="13" height="16" rx="2" /></>,
    ball: <><circle cx="16" cy="16" r="11" /><path d="M8 9c5 4 5 10 0 14M24 9c-5 4-5 10 0 14" /></>,
  };
  return <svg viewBox="0 0 32 32" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function GamesPage() {
  return <GamePage title="Golden games" description={description} path="/games">
    <section aria-label="Choose a game" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => <Link key={card.href} href={card.href} className={`${panelClass} flex flex-col text-inherit no-underline hover:border-[#9a6b22]`}>
        <span className="text-[#9a6b22]"><GameIcon name={card.icon} /></span>
        <h2 className="mt-4 text-2xl text-[#143047]">{card.title}</h2>
        <p className="mt-3 flex-1 text-sm leading-7 text-[var(--gc-brown-soft)]">{card.detail}</p>
        <span className="mt-5 text-sm font-semibold text-[#143047]">Play <span aria-hidden="true">→</span></span>
      </Link>)}
    </section>
    <section aria-labelledby="games-data" className={panelClass}>
      <h2 id="games-data" className="text-2xl">Scores live in this browser only</h2>
      <p className="mt-3 text-sm leading-7">
        Every game saves its scores in local storage under keys starting with <code>gc:games:</code>.
        There are no accounts and no leaderboards. Trivia sets are computed on your device, and clearing your browser storage removes all saved scores. Scores are not uploaded.
      </p>
      <div className="mt-4"><ResetScores /></div>
    </section>
    <section aria-labelledby="games-how" className={panelClass}>
      <h2 id="games-how" className="text-2xl">How the games room works</h2>
      <div className="mt-4 grid gap-5 text-sm leading-7 sm:grid-cols-3">
        <div><h3 className="text-xl">Playable however you move</h3><p className="mt-2">Each game works with a keyboard, with touch, and with a mouse. Live regions announce scores and progress, and reduced-motion settings are respected everywhere.</p></div>
        <div><h3 className="text-xl">Facts with sources</h3><p className="mt-2">Trivia questions come from a bank built only from cited sources — kennel-club histories, the breed standard, and published research — and every answer links to its source. It is a game, not veterinary guidance.</p></div>
        <div><h3 className="text-xl">Nothing to install</h3><p className="mt-2">The games run entirely in your browser, the same as the <Link href="/tools" className={textLinkClass}>tools</Link> they live beside. No downloads and no sign-ups. Scores stay on this device.</p></div>
      </div>
    </section>
  </GamePage>;
}
