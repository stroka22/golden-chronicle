import type { createClient } from "@/lib/supabase/server";
import { registryConfig } from "@/lib/config";
import type { MediaRow } from "@/lib/data";

type SupabaseServer = NonNullable<Awaited<ReturnType<typeof createClient>>>;

/** A short film from the Chronicle's "Photos and films" library, with a signed URL for playback. */
export type EditionFilm = {
  id: string;
  url: string;
  title: string;
  /** ISO date: the linked life event's date, otherwise the day the film was added. */
  date: string | null;
  durationSeconds: number | null;
};

/**
 * Signs the Chronicle's films (media rows with kind "video") for the Digital Edition. Uses the same
 * signed-URL pattern as the Chronicle pages: the owner's client on the dashboard, the service role
 * behind the private edition link. Earlier Plates photographs (kind "photo") are not films.
 */
export async function signEditionFilms(
  supabase: SupabaseServer,
  media: MediaRow[],
  events: { id: string; event_date: string }[],
): Promise<EditionFilm[]> {
  const films = media.filter((item) => item.kind === "video");
  if (films.length === 0) return [];
  const { data } = await supabase.storage
    .from(registryConfig.bucket)
    .createSignedUrls([...new Set(films.map((film) => film.storage_path))], registryConfig.signedUrlSeconds);
  const signed = new Map<string, string>();
  for (const item of data ?? []) {
    if (item.path && item.signedUrl) signed.set(item.path, item.signedUrl);
  }
  const eventDates = new Map(events.map((event) => [event.id, event.event_date]));
  return films.flatMap((film, index) => {
    const url = signed.get(film.storage_path);
    if (!url) return [];
    const eventDate = film.event_id ? eventDates.get(film.event_id) : undefined;
    return [
      {
        id: film.id,
        url,
        title: film.caption?.trim() || "Film " + (index + 1),
        date: eventDate ?? film.created_at?.slice(0, 10) ?? null,
        durationSeconds: film.duration_seconds,
      },
    ];
  });
}

export function filmLength(seconds: number | null) {
  if (!seconds || !Number.isFinite(seconds)) return null;
  const whole = Math.round(seconds);
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}
