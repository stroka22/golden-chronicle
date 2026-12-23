import type { createClient } from "@/lib/supabase/server";

type SupabaseServer = NonNullable<Awaited<ReturnType<typeof createClient>>>;

export type PickPurpose = "edition" | "hardcover";

type PickPhoto = { id: string; isCover: boolean; milestone: string | null };

/**
 * The photographs a keepsake uses. When the owner saved picks, those are used (only photographs still
 * in the library, in library order, at most `cap`). Otherwise the automatic selection is used.
 */
export function chosenPhotos<T extends { id: string }>(ordered: T[], automatic: T[], saved: string[] | null | undefined, cap: number): T[] {
  if (!saved || saved.length === 0) return automatic;
  const wanted = new Set(saved);
  const picked = ordered.filter((photo) => wanted.has(photo.id));
  if (picked.length === 0) return automatic;
  return picked.slice(0, cap);
}

/** Adds or removes one photograph. Adding past the cap is refused (the selection is returned unchanged). */
export function togglePick(selected: string[], id: string, cap: number): { selected: string[]; refused: boolean } {
  if (selected.includes(id)) return { selected: selected.filter((item) => item !== id), refused: false };
  if (selected.length >= cap) return { selected, refused: true };
  return { selected: [...selected, id], refused: false };
}

/** Keeps only ids that are in the library, without duplicates, in library order, at most `cap`. */
export function cleanPicks(ids: unknown, libraryIds: string[], cap: number): string[] {
  if (!Array.isArray(ids)) return [];
  const wanted = new Set(ids.filter((id): id is string => typeof id === "string"));
  return libraryIds.filter((id) => wanted.has(id)).slice(0, cap);
}

export function samePicks(a: string[], b: string[]) {
  if (a.length !== b.length) return false;
  const set = new Set(b);
  return a.every((id) => set.has(id));
}

export type SavedPicks = { ids: string[] | null; problem: "missing" | "error" | null };

function missingSchema(error: { code?: string; message?: string }) {
  return error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message ?? "");
}

/**
 * The owner's saved picks for one keepsake, or null when none are saved. Reads with the caller's
 * client, so RLS limits it to the owner's rows. Before the migration is applied it returns null.
 */
export async function loadSavedPicks(supabase: SupabaseServer, chronicleId: string, purpose: PickPurpose): Promise<SavedPicks> {
  const { data, error } = await supabase
    .from("digital_photo_picks")
    .select("photo_ids")
    .eq("chronicle_id", chronicleId)
    .eq("purpose", purpose)
    .maybeSingle();
  if (error) return { ids: null, problem: missingSchema(error) ? "missing" : "error" };
  const ids = Array.isArray(data?.photo_ids) ? (data.photo_ids as string[]) : null;
  return { ids: ids && ids.length > 0 ? ids : null, problem: null };
}

/** Saved edition picks read with the service role, for the private edition web page. */
export async function loadSavedPicksAdmin(
  admin: SupabaseServer,
  chronicleId: string,
  purpose: PickPurpose,
): Promise<string[] | null> {
  const { data, error } = await admin.from("digital_photo_picks").select("photo_ids").eq("chronicle_id", chronicleId).eq("purpose", purpose).maybeSingle();
  if (error || !data) return null;
  const ids = Array.isArray(data.photo_ids) ? (data.photo_ids as string[]) : null;
  return ids && ids.length > 0 ? ids : null;
}

export type { PickPhoto };
