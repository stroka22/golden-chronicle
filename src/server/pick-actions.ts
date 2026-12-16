"use server";

import { revalidatePath } from "next/cache";
import { getVerifiedUser } from "@/lib/data";
import { digitalEdition } from "@/lib/digital/products";
import { cleanPicks, type PickPurpose } from "@/lib/digital/selection";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function owner(chronicleId: string) {
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) return { ok: false as const, message: "Sign in to continue." };
  if (!uuidPattern.test(chronicleId)) return { ok: false as const, message: "That Chronicle could not be opened." };
  const { data } = await supabase.from("chronicles").select("id, owner_id").eq("id", chronicleId).maybeSingle();
  if (!data || data.owner_id !== user.id) return { ok: false as const, message: "That Chronicle could not be opened." };
  return { ok: true as const, supabase };
}

function saveProblem(error: { code?: string; message?: string }) {
  if (error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message ?? "")) {
    return "Choosing photographs is waiting on a database update. Please try again later.";
  }
  return "The selection could not be saved.";
}

/** Saves the owner's Digital Edition photograph selection (at most the edition's cap). */
export async function saveEditionPicks(chronicleId: string, ids: string[]) {
  const context = await owner(chronicleId);
  if (!context.ok) return context;
  const { data: photos } = await context.supabase
    .from("chronicle_photos")
    .select("id, taken_on, position")
    .eq("chronicle_id", chronicleId);
  const library = [...(photos ?? [])]
    .sort((a, b) => String(a.taken_on ?? "9999").localeCompare(String(b.taken_on ?? "9999")) || Number(a.position) - Number(b.position))
    .map((photo) => photo.id as string);
  const clean = cleanPicks(ids, library, digitalEdition.photoCap);
  if (clean.length === 0) return { ok: false as const, message: "Choose at least one photograph." };
  const purpose: PickPurpose = "edition";
  const { error } = await context.supabase
    .from("digital_photo_picks")
    .upsert({ chronicle_id: chronicleId, purpose, photo_ids: clean, updated_at: new Date().toISOString() }, { onConflict: "chronicle_id,purpose" });
  if (error) return { ok: false as const, message: saveProblem(error) };
  revalidatePath("/dashboard/chronicles/" + chronicleId + "/digital");
  return { ok: true as const, message: "Saved. The Digital Edition now uses these " + clean.length + " photographs." };
}

/** Clears the saved Digital Edition selection so the automatic one is used again. */
export async function resetEditionPicks(chronicleId: string) {
  const context = await owner(chronicleId);
  if (!context.ok) return context;
  const { error } = await context.supabase.from("digital_photo_picks").delete().eq("chronicle_id", chronicleId).eq("purpose", "edition");
  if (error) return { ok: false as const, message: saveProblem(error) };
  revalidatePath("/dashboard/chronicles/" + chronicleId + "/digital");
  return { ok: true as const, message: "Back to the automatic selection." };
}
