"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { registryConfig } from "@/lib/config";
import { captureFilmPoster } from "@/lib/film-poster-capture";
import type { LibraryExtra } from "@/lib/keepsake/types";
import { createClient } from "@/lib/supabase/client";

const MAX_FAILURES = 3;

/**
 * Owner dashboard only. Films added before preview pictures existed have no poster yet. This grabs a frame
 * from each one in the browser, stores it next to the film, and refreshes the page. Until then the player
 * falls back to a frame hint, so nothing breaks if this never runs (for example when the browser cannot
 * decode the film).
 */
export function FilmPosterBackfill({ extras, sample = false }: { extras: LibraryExtra[]; sample?: boolean }) {
  const router = useRouter();
  const attempted = useRef(new Set<string>());
  const running = useRef(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);

  useEffect(() => {
    if (sample || running.current) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const todo = extras
      .flatMap((item) => (item.kind === "film" && item.missingPoster ? [item.missingPoster] : []))
      .filter((item) => !attempted.current.has(item.to));
    if (todo.length === 0) return;
    const supabase = createClient();
    if (!supabase) return;
    running.current = true;
    todo.forEach((item) => attempted.current.add(item.to));
    let made = 0;
    let failures = 0;
    setProgress({ done: 0, total: todo.length });
    void (async () => {
      for (const item of todo) {
        if (failures >= MAX_FAILURES) break;
        try {
          const film = await supabase.storage.from(registryConfig.bucket).download(item.from);
          const poster = film.data ? await captureFilmPoster(film.data) : null;
          if (!poster) {
            failures += 1;
            continue;
          }
          const stored = await supabase.storage.from(registryConfig.bucket).upload(item.to, poster, {
            contentType: "image/jpeg",
            upsert: false,
          });
          if (stored.error && !/exists|duplicate/i.test(stored.error.message)) {
            failures += 1;
            continue;
          }
          made += 1;
          setProgress({ done: made, total: todo.length });
        } catch {
          failures += 1;
        }
      }
      running.current = false;
      setProgress(null);
      if (made > 0) router.refresh();
    })();
  }, [extras, sample, router]);

  if (!progress) return null;
  return (
    <p role="status" className="-mt-4 text-xs leading-5 text-[var(--gc-brown-soft)]">
      Making film previews: {progress.done} of {progress.total}.
    </p>
  );
}
