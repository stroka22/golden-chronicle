import type { SupabaseClient } from "@supabase/supabase-js";
import { registryConfig, type ChroniclePrivacy } from "@/lib/config";
import { storagePath } from "@/lib/media-path";
import { thumbnailPath } from "@/lib/keepsake/thumbnail";

function missingTable(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = error.message ?? "";
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    /schema cache/i.test(message) ||
    /does not exist/i.test(message)
  );
}

export async function relocateChroniclePhotos(
  supabase: SupabaseClient,
  input: {
    ownerId: string;
    chronicleId: string;
    privacy: ChroniclePrivacy;
    shareToken: string;
  },
) {
  const { data, error } = await supabase
    .from("chronicle_photos")
    .select("id, storage_path")
    .eq("chronicle_id", input.chronicleId);
  if (error) {
    if (missingTable(error)) return null;
    return "The photographs could not be prepared for the new privacy setting.";
  }

  for (const item of data ?? []) {
    const ext = String(item.storage_path).split(".").pop()?.toLowerCase() ?? "";
    let nextPath: string;
    try {
      nextPath = storagePath({
        ownerId: input.ownerId,
        chronicleId: input.chronicleId,
        privacy: input.privacy,
        shareToken: input.shareToken,
        mediaId: item.id,
        ext,
      });
    } catch {
      return "A photograph in this Chronicle uses an unsupported name.";
    }
    if (nextPath === item.storage_path) continue;
    const moved = await supabase.storage.from(registryConfig.photoBucket).move(item.storage_path, nextPath);
    if (moved.error) return "The photographs could not be moved for the new privacy setting. Try again.";
    // The thumbnail follows its photograph. One that was never made is simply skipped.
    const thumbFrom = thumbnailPath(item.storage_path);
    const thumbTo = thumbnailPath(nextPath);
    if (thumbFrom && thumbTo) await supabase.storage.from(registryConfig.photoBucket).move(thumbFrom, thumbTo);
    const updated = await supabase.from("chronicle_photos").update({ storage_path: nextPath }).eq("id", item.id);
    if (updated.error) return "A photograph moved, but its record could not be updated. Try again.";
  }
  return null;
}
