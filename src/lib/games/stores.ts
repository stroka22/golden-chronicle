"use client";

import { createBrowserStore } from "@/lib/tools/browser-store";
import { initialFetchState, parseFetchState, type FetchState } from "./fetch";
import { initialMemoryState, parseMemoryState, type MemoryState } from "./memory";
import { initialTriviaState, parseTriviaState, type TriviaState } from "./trivia";

export const triviaStore = createBrowserStore<TriviaState>("gc:games:trivia", initialTriviaState(), parseTriviaState);
export const memoryStore = createBrowserStore<MemoryState>("gc:games:memory", initialMemoryState(), parseMemoryState);
export const fetchStore = createBrowserStore<FetchState>("gc:games:fetch", initialFetchState(), parseFetchState);

export const gameStorageKeys = ["gc:games:trivia", "gc:games:memory", "gc:games:fetch"] as const;

/**
 * Reset every saved games score: clears the known stores (so mounted views
 * refresh immediately) and sweeps any other gc:games:* keys. Returns an error
 * message when the browser blocks part of the reset.
 */
export function clearAllGamesScores(): string | null {
  triviaStore.clear();
  memoryStore.clear();
  fetchStore.clear();
  try {
    const extras: string[] = [];
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (key && key.startsWith("gc:games:") && !(gameStorageKeys as readonly string[]).includes(key)) extras.push(key);
    }
    for (const key of extras) window.localStorage.removeItem(key);
    return null;
  } catch {
    return "Your browser blocked part of the reset. Clear this site’s saved data in your browser settings too.";
  }
}
