import { loadOwnedChronicle } from "@/lib/data";
import { chronicleIdForEditionToken } from "@/lib/digital/access";
import { buildEditionPdf } from "@/lib/digital/build";
import { isEditionFormat } from "@/lib/digital/edition-plan";
import { signEditionFilms } from "@/lib/digital/films";
import { fileResponse } from "@/lib/digital/owner";
import { fileSlug } from "@/lib/digital/picks";
import { loadSavedPicksAdmin } from "@/lib/digital/selection";
import { sourceFromOwned } from "@/lib/digital/source";
import { siteConfig } from "@/lib/config";
import { photoDataUri } from "@/lib/keepsake/photo-source";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * The Digital Edition PDF for anyone holding the private edition link, so the "Download PDF" button
 * on the flipbook works for family the owner shared it with. The link already opens the whole edition.
 */
export async function GET(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const format = new URL(request.url).searchParams.get("format") ?? "print";
  if (!isEditionFormat(format)) return new Response("Unknown format.", { status: 400 });
  const found = await chronicleIdForEditionToken(token);
  if (!found) return new Response("Not found.", { status: 404 });
  const admin = found.admin as unknown as Parameters<typeof loadOwnedChronicle>[0];
  const owned = await loadOwnedChronicle(admin, found.chronicleId);
  if (!owned) return new Response("Not found.", { status: 404 });
  const [films, picks] = await Promise.all([
    signEditionFilms(admin, owned.media, owned.events),
    loadSavedPicksAdmin(found.admin, found.chronicleId, "edition"),
  ]);
  const source = sourceFromOwned(owned, { films, editionPhotoIds: picks, editionUrl: siteConfig.url + "/edition/" + token });
  if (source.photos.length === 0) return new Response("This edition has no photographs yet.", { status: 400 });
  const result = await buildEditionPdf(source, format, photoDataUri);
  const response = fileResponse(result.buffer, "application/pdf", fileSlug(source.name) + "-digital-edition-" + format + ".pdf");
  response.headers.set("X-Robots-Tag", "noindex");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}
