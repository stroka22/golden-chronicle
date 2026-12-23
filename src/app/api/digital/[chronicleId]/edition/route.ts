import { loadEditionAccess } from "@/lib/digital/access";
import { buildEditionPdf } from "@/lib/digital/build";
import { isEditionFormat } from "@/lib/digital/edition-plan";
import { fileResponse, ownerSource } from "@/lib/digital/owner";
import { fileSlug } from "@/lib/digital/picks";
import { photoDataUri } from "@/lib/keepsake/photo-source";
import { signEditionFilms } from "@/lib/digital/films";
import { loadSavedPicks } from "@/lib/digital/selection";
import { sourceFromOwned } from "@/lib/digital/source";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** The paid Digital Edition PDF. Locked unless a paid purchase is recorded for this Chronicle. */
export async function GET(request: Request, context: { params: Promise<{ chronicleId: string }> }) {
  const { chronicleId } = await context.params;
  const format = new URL(request.url).searchParams.get("format") ?? "print";
  if (!isEditionFormat(format)) return new Response("Unknown format.", { status: 400 });
  const loaded = await ownerSource(chronicleId);
  if ("error" in loaded) return loaded.error;
  const access = await loadEditionAccess(loaded.supabase, chronicleId);
  if (!access.purchased) {
    return new Response("The Digital Edition unlocks after it is bought for this Chronicle.", { status: 402 });
  }
  if (loaded.source.photos.length === 0) return new Response("Add photographs before making the edition.", { status: 400 });
  const [films, picks] = await Promise.all([
    signEditionFilms(loaded.supabase, loaded.owned.media, loaded.owned.events),
    loadSavedPicks(loaded.supabase, chronicleId, "edition"),
  ]);
  const source = sourceFromOwned(loaded.owned, {
    films,
    editionPhotoIds: picks.ids,
    editionUrl: access.linkToken ? siteConfig.url + "/edition/" + access.linkToken : null,
  });
  const result = await buildEditionPdf(source, format, photoDataUri);
  return fileResponse(result.buffer, "application/pdf", fileSlug(loaded.source.name) + "-digital-edition-" + format + ".pdf");
}
