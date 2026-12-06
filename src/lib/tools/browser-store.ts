"use client";

import { useSyncExternalStore } from "react";

type Snapshot<T> = { value: T; ready: boolean; error: string | null };
type Update<T> = T | ((current: T) => T);

/**
 * One module-level store per key. Nothing is read or written during SSR, and
 * subscribing never overwrites saved data. Failed writes retain an in-memory copy.
 */
export function createBrowserStore<T>(key: `gc:${string}`, initial: T, parse: (value: unknown) => T | null) {
  const serverSnapshot: Snapshot<T> = { value: initial, ready: false, error: null };
  let snapshot = serverSnapshot;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());

  function read() {
    try {
      const raw = window.localStorage.getItem(key);
      const value = raw === null ? initial : parse(JSON.parse(raw));
      snapshot = {
        value: value ?? initial,
        ready: true,
        error: value === null ? "Saved data could not be read. Delete my data to start fresh, or enter a new plan." : null,
      };
    } catch {
      snapshot = {
        value: snapshot.value,
        ready: true,
        error: "Browser storage is unavailable or unreadable. Changes stay on this page but may not survive a reload.",
      };
    }
    emit();
  }

  function onStorage(event: StorageEvent) {
    if (event.key === key || event.key === null) read();
  }

  const store = {
    subscribe(listener: () => void) {
      if (listeners.size === 0) {
        window.addEventListener("storage", onStorage);
        read();
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => serverSnapshot,
    setValue(update: Update<T>) {
      const value = typeof update === "function" ? (update as (current: T) => T)(snapshot.value) : update;
      if (snapshot.ready && !snapshot.error && Object.is(value, snapshot.value)) return;
      let error: string | null = null;
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        error = "Your browser could not save this change. It is available on this page only; storage may be blocked or full.";
      }
      snapshot = { value, ready: true, error };
      emit();
    },
    clear() {
      let error: string | null = null;
      try {
        window.localStorage.removeItem(key);
      } catch {
        error = "Your browser blocked deletion. Clear this site's saved data in your browser settings too.";
      }
      snapshot = { value: initial, ready: true, error };
      emit();
    },
  };
  return store;
}

export function useBrowserStore<T>(store: ReturnType<typeof createBrowserStore<T>>) {
  return { ...useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot), setValue: store.setValue, clear: store.clear };
}
