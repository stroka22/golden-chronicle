import { readFile } from "node:fs/promises";
import path from "node:path";
import { pdfFilename, pdfResponse, renderKeepsakePdf } from "@/lib/keepsake/render-pdf";
import { sampleBook, sampleDeskPhotos, sampleFileFor, samplePdfSheets } from "@/lib/keepsake/sample";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }
  const book = sampleBook();
  const loaded = await Promise.all(
    sampleDeskPhotos().map(async (photo) => {
      const file = sampleFileFor(photo.id);
      if (!file) return [photo.id, null] as const;
      const bytes = await readFile(path.join(process.cwd(), "public", "sample", "keepsake", file));
      return [photo.id, `data:image/jpeg;base64,${bytes.toString("base64")}`] as const;
    }),
  );
  const byId = new Map(loaded);
  const sheets = samplePdfSheets((id) => byId.get(id) ?? null);
  const buffer = await renderKeepsakePdf(book.trimSize, sheets);
  return pdfResponse(buffer, pdfFilename(`${book.title}-sample`));
}
