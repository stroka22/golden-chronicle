import { mkdir, rm } from "node:fs/promises";
import { close, createIndex } from "pagefind";
import { searchDocumentHtml, searchRecords } from "../src/content/search-documents";

async function main() {
  const outputPath = "public/pagefind";
  const records = searchRecords();

  await rm(outputPath, { recursive: true, force: true });
  await mkdir(outputPath, { recursive: true });

  const created = await createIndex({ forceLanguage: "en", writePlayground: false });
  if (!created.index || created.errors.length > 0) {
    console.error(created.errors.join("\n"));
    process.exit(1);
  }

  for (const record of records) {
    const added = await created.index.addHTMLFile({
      url: record.url,
      content: searchDocumentHtml(record),
    });
    if (added.errors.length > 0) {
      console.error(record.url, added.errors.join("\n"));
      process.exit(1);
    }
  }

  const written = await created.index.writeFiles({ outputPath });
  if (written.errors.length > 0) {
    console.error(written.errors.join("\n"));
    process.exit(1);
  }

  await close();
  console.log(`Pagefind indexed ${records.length} guide pages into ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
