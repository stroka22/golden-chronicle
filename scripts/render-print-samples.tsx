/**
 * Renders sample print files for both hardbound sizes from the Barley sample book, so the RPI
 * file specs can be checked locally:  npx tsx scripts/render-print-samples.tsx [outDir]
 * Then: pdfinfo -box <file>. Writes nothing outside outDir and calls no service.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { renderPrintCover, renderPrintInterior } from "@/lib/hardcover/print-pdf";
import { coverLayout, rpiSpecs } from "@/lib/hardcover/rpi-spec";
import { hardcoverSizes } from "@/lib/hardcover/products";
import { sampleBook, sampleDeskPhotos, sampleFileFor, samplePdfSheets } from "@/lib/keepsake/sample";

async function main() {
  const out = process.argv[2] ?? path.join(process.cwd(), "print-samples");
  await mkdir(out, { recursive: true });
  const book = sampleBook();
  const loaded = await Promise.all(
    sampleDeskPhotos().map(async (photo) => {
      const file = sampleFileFor(photo.id);
      if (!file) return [photo.id, null] as const;
      const bytes = await readFile(path.join(process.cwd(), "public", "sample", "keepsake", file));
      return [photo.id, "data:image/jpeg;base64," + bytes.toString("base64")] as const;
    }),
  );
  const byId = new Map(loaded);
  const sheets = samplePdfSheets((id) => byId.get(id) ?? null);
  const coverPhoto = sampleDeskPhotos().find((photo) => photo.isCover) ?? sampleDeskPhotos()[0];
  const title = sheets[0]?.kind === "title" ? sheets[0] : null;
  for (const size of hardcoverSizes) {
    const spec = rpiSpecs[size.id];
    const interior = await renderPrintInterior(sheets, spec);
    const cover = await renderPrintCover(
      { title: title?.title ?? book.title, years: title?.years ?? null, dedication: title?.dedication ?? null, coverSrc: coverPhoto ? (byId.get(coverPhoto.id) ?? null) : null },
      spec,
      interior.pageCount,
    );
    const slug = size.id === "8x8" ? "8x8" : "10.75x10.75";
    await writeFile(path.join(out, "interior-" + slug + ".pdf"), interior.buffer);
    await writeFile(path.join(out, "cover-" + slug + ".pdf"), cover);
    const layout = coverLayout(interior.pageCount, spec);
    console.log(slug, "book pages", sheets.length, "print pages", interior.pageCount, "cover", layout.width + " x " + layout.height, "spine", layout.spine);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
