import { siteConfig } from "@/lib/config";
import { loadOwnedChronicle } from "@/lib/data";
import { chronicleIdForEditionToken } from "@/lib/digital/access";
import { loadSavedPicksAdmin } from "@/lib/digital/selection";
import { sourceFromOwned, type DigitalSource } from "@/lib/digital/source";

export function editionUrl(token: string) {
  return siteConfig.url + "/edition/" + token;
}

export function isEditionToken(token: string) {
  return /^[0-9a-f]{64}$/.test(token);
}

/** The edition behind a private link, only while it is paid for. Films are left out (not needed for sharing). */
export async function loadEditionByToken(token: string): Promise<{ source: DigitalSource; chronicleId: string } | null> {
  if (!isEditionToken(token)) return null;
  const found = await chronicleIdForEditionToken(token);
  if (!found) return null;
  const admin = found.admin as unknown as Parameters<typeof loadOwnedChronicle>[0];
  const owned = await loadOwnedChronicle(admin, found.chronicleId);
  if (!owned) return null;
  const picks = await loadSavedPicksAdmin(found.admin, found.chronicleId, "edition");
  return { source: sourceFromOwned(owned, { editionPhotoIds: picks }), chronicleId: found.chronicleId };
}
