import { getVerifiedUser, loadOwnedChronicle } from "@/lib/data";
import { sourceFromOwned } from "@/lib/digital/source";

/** Loads a Chronicle for a download route, only for its signed-in owner. Returns a Response on failure. */
export async function ownerSource(chronicleId: string) {
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) return { error: new Response("Sign in to download this.", { status: 401 }) } as const;
  const owned = await loadOwnedChronicle(supabase, chronicleId);
  if (!owned || owned.chronicle.owner_id !== user.id) {
    return { error: new Response("That Chronicle could not be opened.", { status: 404 }) } as const;
  }
  return { supabase, user, owned, source: sourceFromOwned(owned) } as const;
}

export function fileResponse(bytes: Buffer | Uint8Array, type: string, filename: string) {
  return new Response(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": type,
      "Content-Disposition": 'attachment; filename="' + filename + '"',
      "Cache-Control": "private, no-store",
    },
  });
}
