"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { buttonClass, quietButtonClass } from "@/components/ui";
import { leoPhotos } from "@/data/leo-photos";
import {
  clientRandom, dealMemoryDeck, memoryDifficulties, recordMemoryResult,
  type MemoryDealtCard, type MemoryDifficulty,
} from "@/lib/games/memory";
import { memoryStore } from "@/lib/games/stores";
import { useBrowserStore } from "@/lib/tools/browser-store";
import { GamesDataNote } from "./games-data-note";
import { panelClass } from "./game-page";
import { cardBackGlyph, iconFaces, type MemoryFaceView } from "./memory-icons";

const FLIP_BACK_MS = 900;

/**
 * Card faces: real Leo photos when the collection has enough entries for the
 * chosen difficulty (six for easy, eight for medium), hand-drawn icons
 * otherwise. Today the repo has no photos, so icons are always used.
 */
function buildFaces(pairs: number): MemoryFaceView[] {
  if (leoPhotos.length >= pairs) {
    return leoPhotos.slice(0, pairs).map((photo) => ({
      id: photo.src,
      name: photo.alt,
      node: (
        <span className="relative block h-full w-full overflow-hidden rounded-lg bg-[#f6e8c9]">
          <Image src={photo.src} alt="" fill sizes="140px" className="object-cover" />
        </span>
      ),
    }));
  }
  return iconFaces.slice(0, pairs);
}

export function MemoryMatch() {
  const { value: state, ready, error, setValue, clear } = useBrowserStore(memoryStore);
  const [difficulty, setDifficulty] = useState<MemoryDifficulty>("easy");
  const [faces, setFaces] = useState<MemoryFaceView[]>([]);
  const [deck, setDeck] = useState<MemoryDealtCard[] | null>(null);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [busy, setBusy] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const flipBackTimer = useRef<number | null>(null);

  const config = memoryDifficulties.find((entry) => entry.id === difficulty)!;
  const won = deck !== null && matched.length === deck.length;

  useEffect(() => {
    return () => {
      if (flipBackTimer.current !== null) window.clearTimeout(flipBackTimer.current);
    };
  }, []);

  useEffect(() => {
    if (startedAt === null || won) return;
    const id = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 250);
    return () => window.clearInterval(id);
  }, [startedAt, won]);

  function deal(nextDifficulty: MemoryDifficulty) {
    if (flipBackTimer.current !== null) window.clearTimeout(flipBackTimer.current);
    const nextConfig = memoryDifficulties.find((entry) => entry.id === nextDifficulty)!;
    const nextFaces = buildFaces(nextConfig.pairs);
    setDifficulty(nextDifficulty);
    setFaces(nextFaces);
    setDeck(dealMemoryDeck(nextFaces, clientRandom()));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setStartedAt(null);
    setElapsed(0);
    setBusy(false);
    setAnnouncement(`New ${nextConfig.label.toLowerCase()} game dealt: ${nextConfig.grid}.`);
  }

  function flipCard(card: MemoryDealtCard, now: number) {
    if (busy || deck === null || won) return;
    if (matched.includes(card.key) || flipped.includes(card.key)) return;
    if (startedAt === null) setStartedAt(now);
    const next = [...flipped, card.key];
    setFlipped(next);
    if (next.length < 2) return;

    const nextMoves = moves + 1;
    setMoves(nextMoves);
    const [firstKey, secondKey] = next;
    const firstFace = deck.find((entry) => entry.key === firstKey)!.face;
    const secondFace = deck.find((entry) => entry.key === secondKey)!.face;
    if (firstFace.id === secondFace.id) {
      const nextMatched = [...matched, firstKey, secondKey];
      setMatched(nextMatched);
      setFlipped([]);
      if (nextMatched.length === deck.length) {
        // Winning flip: settle the final time and record the local best here,
        // in the event that ended the round.
        const seconds = Math.floor((now - (startedAt ?? now)) / 1000);
        setElapsed(seconds);
        setValue((current) => recordMemoryResult(current, difficulty, nextMoves, seconds));
        setAnnouncement(`Match found: ${firstFace.name}. All ${config.pairs} pairs found in ${nextMoves} moves and ${seconds} seconds.`);
      } else {
        setAnnouncement(`Match found: ${firstFace.name}. Moves: ${nextMoves}.`);
      }
    } else {
      setBusy(true);
      setAnnouncement(`No match. Moves: ${nextMoves}.`);
      flipBackTimer.current = window.setTimeout(() => {
        setFlipped([]);
        setBusy(false);
      }, FLIP_BACK_MS);
    }
  }

  const best = state.best[difficulty];
  const faceView = (faceId: string) => faces.find((entry) => entry.id === faceId);

  return <div className="space-y-6">
    <GamesDataNote ready={ready} error={error} onReset={() => { clear(); setAnnouncement("Saved best scores have been reset."); }} scopeLabel="this game’s saved scores" scopeNote="Best results per difficulty are reset; any round in progress keeps running." />
    <section className={panelClass} aria-labelledby="memory-heading">
      <h2 id="memory-heading" className="text-2xl">Memory match</h2>
      <fieldset className="mt-4">
        <legend className="text-sm font-semibold">Difficulty</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {memoryDifficulties.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={difficulty === entry.id ? buttonClass : quietButtonClass}
              aria-pressed={difficulty === entry.id}
              onClick={() => { if (difficulty !== entry.id || deck === null) deal(entry.id); }}
            >
              {entry.label} · {entry.grid}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className={buttonClass} onClick={() => deal(difficulty)}>{deck === null ? "Deal the cards" : "Deal a new game"}</button>
        {best ? <p className="text-sm">Best on {config.label.toLowerCase()}: {best.moves} {best.moves === 1 ? "move" : "moves"} in {best.seconds} seconds.</p> : <p className="text-sm">No best score yet on {config.label.toLowerCase()}.</p>}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold" role="group" aria-label="Round status">
        <p>Moves: {moves}</p>
        <p>Time: {elapsed} s</p>
        <p>Found: {matched.length / 2} of {config.pairs} pairs</p>
      </div>
      <p role="status" aria-live="polite" className="mt-2 text-sm">{announcement}</p>
      {deck === null ? <p className="mt-6 rounded-xl bg-[#f6e8c9] p-4 leading-7">
        Cards are drawn as simple icons (this repo has no dog photos, and we use no stock or generated images).
        Choose a difficulty and deal the cards to start. Every card is a button: use Tab and Enter, or tap, to flip two at a time and find the pairs.
      </p> : <ul className="mt-6 grid grid-cols-4 gap-2 sm:gap-3">
        {deck.map((card, index) => {
          const isMatched = matched.includes(card.key);
          const isUp = isMatched || flipped.includes(card.key);
          const view = faceView(card.face.id);
          return <li key={card.key}>
            <button
              type="button"
              className={`memory-card aspect-square w-full rounded-xl border p-1 ${isUp ? "flipped" : ""} ${isMatched ? "border-[#2e6b3f] bg-[#eef3e6]" : isUp ? "border-[#143047] bg-[#fcf7ee]" : "border-[#e4d3b0] bg-[#f6e8c9]"}`}
              disabled={isMatched}
              aria-label={isMatched ? `${card.face.name}, matched` : isUp ? `Card ${index + 1}, ${card.face.name}` : `Card ${index + 1}, face down`}
              onClick={() => flipCard(card, Date.now())}
            >
              <span className="memory-card-inner" aria-hidden="true">
                <span className="memory-face memory-face-back">{cardBackGlyph}</span>
                <span className="memory-face memory-face-front">{view?.node}</span>
              </span>
            </button>
          </li>;
        })}
      </ul>}
      {won ? <p className="mt-6 rounded-xl bg-[#143047] p-4 text-[#fcf7ee]" role="status">
        All {config.pairs} pairs found in {moves} {moves === 1 ? "move" : "moves"} and {elapsed} seconds. Deal a new game to play again.
      </p> : null}
    </section>
  </div>;
}
