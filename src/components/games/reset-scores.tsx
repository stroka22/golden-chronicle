"use client";

import { useBrowserStore } from "@/lib/tools/browser-store";
import { clearAllGamesScores, fetchStore, memoryStore, triviaStore } from "@/lib/games/stores";
import { GamesDataNote } from "./games-data-note";

/** Hub-level reset: clears every gc:games:* score across the three games. */
export function ResetScores() {
  const trivia = useBrowserStore(triviaStore);
  const memory = useBrowserStore(memoryStore);
  const fetch = useBrowserStore(fetchStore);
  const ready = trivia.ready && memory.ready && fetch.ready;
  const error = trivia.error ?? memory.error ?? fetch.error;
  return (
    <GamesDataNote
      ready={ready}
      error={error}
      onReset={() => { clearAllGamesScores(); }}
      scopeLabel="every game’s saved scores"
      scopeNote="This resets trivia streaks and best scores, memory-match bests, and fetch best catches at once."
    />
  );
}
