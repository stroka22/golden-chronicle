import { buildEditionPdf } from "@/lib/digital/build";
import { isEditionFormat } from "@/lib/digital/edition-plan";
import { fileResponse } from "@/lib/digital/owner";
import { loadSamplePhoto, sampleDigitalSource } from "@/lib/digital/sample";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Sample Digital Edition from Barley (not a registered dog). Development only. */
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const query = new URL(request.url).searchParams;
  const format = query.get("format") ?? "print";
  if (!isEditionFormat(format)) return new Response("Unknown format.", { status: 400 });
  const result = await buildEditionPdf(sampleDigitalSource(query.get("memorial") === "1"), format, loadSamplePhoto, true);
  return fileResponse(result.buffer, "application/pdf", "barley-sample-digital-edition-" + format + ".pdf");
}
