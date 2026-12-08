import * as ReactPDF from "@react-pdf/renderer";
import { KeepsakeDocument, type PdfSheet } from "@/lib/keepsake/pdf-document";
import type { TrimSize } from "@/lib/keepsake/types";

const { renderToBuffer } = ReactPDF;

export async function renderKeepsakePdf(trim: TrimSize, sheets: PdfSheet[]) {
  return renderToBuffer(<KeepsakeDocument trim={trim} sheets={sheets} />);
}

export function pdfFilename(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "chronicle"}-keepsake.pdf`;
}

export function pdfResponse(buffer: Buffer, filename: string) {
  return new Response(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
