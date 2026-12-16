import type { KeepsakeLayout, KeepsakePageDraft } from "@/lib/keepsake/types";
import type { PdfSheet } from "@/lib/keepsake/pdf-document";

export function buildKeepsakeSheets(input: {
  title: string;
  yearsLabel: string;
  dedication: string;
  pages: KeepsakePageDraft[];
  photo: (id: string) => { src: string | null; caption: string | null; milestone: string | null } | null;
  /** Main photograph for the cover, as a data URI. */
  coverSrc?: string | null;
}): PdfSheet[] {
  const sheets: PdfSheet[] = [
    {
      kind: "title",
      title: input.title,
      years: input.yearsLabel || null,
      dedication: input.dedication || null,
      coverSrc: input.coverSrc ?? null,
    },
  ];
  for (const page of input.pages) {
    const photos = page.photoIds.map((id) => {
      const found = input.photo(id);
      return found ?? { src: null, caption: null, milestone: null };
    });
    const layout: KeepsakeLayout = page.layout;
    if (layout === "two_up" && photos.length < 2) continue;
    if (layout !== "two_up" && photos.length < 1) continue;
    sheets.push({ kind: "photos", layout, photos });
  }
  return sheets;
}
