import { readFile } from "node:fs/promises";
import path from "node:path";
import { buildKeepsakeSheets } from "@/lib/keepsake/pdf-sheets";
import { pdfFilename, pdfResponse, renderKeepsakePdf } from "@/lib/keepsake/render-pdf";
import { sampleBook, sampleDeskPhotos, sampleFileFor } from "@/lib/keepsake/sample";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }
  const book = sampleBook();
  const photos = sampleDeskPhotos();
  const loaded = await Promise.all(
    photos.map(async (photo) => {
      const file = sampleFileFor(photo.id);
      if (!file) return { ...photo, src: null as string | null };
      const bytes = await readFile(path.join(process.cwd(), "public", "sample", "keepsake", file));
      return { ...photo, src: `data:image/jpeg;base64,${bytes.toString("base64")}` };
    }),
  );
  const byId = new Map(loaded.map((photo) => [photo.id, photo]));
  const sheets = buildKeepsakeSheets({
    title: book.title,
    yearsLabel: book.yearsLabel,
    dedication: book.dedication,
    pages: book.pages,
    photo: (id) => {
      const photo = byId.get(id);
      if (!photo) return null;
      return { src: photo.src, caption: photo.caption, milestone: photo.milestone };
    },
  });
  const buffer = await renderKeepsakePdf(book.trimSize, sheets);
  return pdfResponse(buffer, pdfFilename(`${book.title}-sample`));
}
