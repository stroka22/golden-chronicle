"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { registryConfig } from "@/lib/config";
import { thumbnailFromBlob } from "@/lib/keepsake/compress";
import type { ChroniclePhoto } from "@/lib/keepsake/types";
import { runWithConcurrency } from "@/lib/keepsake/upload-queue";
import { createClient } from "@/lib/supabase/client";

/** Photographs handled per visit, so a first visit after the update never pulls a whole library over mobile data. */
const PER_VISIT = 40;
const MAX_FAILURES = 3;

/**
 * Owner dashboard only. Photographs stored before thumbnails existed, and earlier photographs just moved into the
 * library, have no thumbnail yet. This makes the missing ones in the browser, a few at a time, and then refreshes
 * the page. Until a thumbnail exists the grid shows the full photograph, so nothing breaks if this never runs.
 */
export function ThumbnailBackfill({ photos, sample = false }: { photos: ChroniclePhoto[]; sample?: boolean }) {
  const router = useRouter();
  const attempted = useRef(new Set<string>());
  const running = useRef(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);

  useEffect(() => {
    if (sample || running.current) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const todo = photos
      .flatMap((photo) => (photo.missingThumb ? [photo.missingThumb] : []))
      .filter((item) => !attempted.current.has(item.to))
      .slice(0, PER_VISIT);
    if (todo.length === 0) return;
    const supabase = createClient();
    if (!supabase) return;
    running.current = true;
    todo.forEach((item) => attempted.current.add(item.to));
    let made = 0;
    let failures = 0;
    setProgress({ done: 0, total: todo.length });
    void (async () => {
      await runWithConcurrency(todo, 2, async (item) => {
        if (failures >= MAX_FAILURES) return false;
        try {
          const original = await supabase.storage.from(registryConfig.photoBucket).download(item.from);
          const blob = original.data ? await thumbnailFromBlob(original.data) : null;
          if (!blob) {
            failures += 1;
            return false;
          }
          const stored = await supabase.storage.from(registryConfig.photoBucket).upload(item.to, blob, {
            contentType: "image/jpeg",
            upsert: false,
          });
          if (stored.error && !/exists|duplicate/i.test(stored.error.message)) {
            failures += 1;
            return false;
          }
          made += 1;
          setProgress({ done: made, total: todo.length });
          return true;
        } catch {
          failures += 1;
          return false;
        }
      });
      running.current = false;
      setProgress(null);
      if (made > 0) router.refresh();
    })();
  }, [photos, sample, router]);

  if (!progress) return null;
  return (
    <p role="status" className="mt-3 text-xs leading-5 text-[var(--gc-brown-soft)]">
      Making small previews so this page loads faster: {progress.done} of {progress.total}.
    </p>
  );
}
