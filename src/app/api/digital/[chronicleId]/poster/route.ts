import { loadEditionAccess } from "@/lib/digital/access";
import { buildPosterPdf } from "@/lib/digital/build";
import { fileResponse, ownerSource } from "@/lib/digital/owner";
import { fileSlug } from "@/lib/digital/picks";
import { isPosterSize } from "@/lib/digital/poster-document";
import { milestonePoster } from "@/lib/digital/products";
import { photoDataUri } from "@/lib/keepsake/photo-source";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: Request, context: { params: Promise<{ chronicleId: string }> }) {
  const { chronicleId } = await context.params;
  const size = new URL(request.url).searchParams.get("size") ?? "letter";
  if (!isPosterSize(size)) return new Response("Unknown size.", { status: 400 });
  const loaded = await ownerSource(chronicleId);
  if ("error" in loaded) return loaded.error;
  if (milestonePoster.access === "edition") {
    const access = await loadEditionAccess(loaded.supabase, chronicleId);
    if (!access.purchased) return new Response("The poster comes with the Digital Edition.", { status: 402 });
  }
  const buffer = await buildPosterPdf(loaded.source, size, photoDataUri);
  if (!buffer) return new Response("Add photographs before making a poster.", { status: 400 });
  return fileResponse(buffer, "application/pdf", fileSlug(loaded.source.name) + "-milestone-poster-" + size + ".pdf");
}
