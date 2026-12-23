import { buildPosterPdf } from "@/lib/digital/build";
import { fileResponse } from "@/lib/digital/owner";
import { isPosterSize } from "@/lib/digital/poster-document";
import { loadSamplePhoto, sampleDigitalSource } from "@/lib/digital/sample";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const query = new URL(request.url).searchParams;
  const size = query.get("size") ?? "letter";
  if (!isPosterSize(size)) return new Response("Unknown size.", { status: 400 });
  const buffer = await buildPosterPdf(sampleDigitalSource(query.get("memorial") === "1"), size, loadSamplePhoto, true);
  if (!buffer) return new Response("No photographs.", { status: 400 });
  return fileResponse(buffer, "application/pdf", "barley-sample-poster-" + size + ".pdf");
}
