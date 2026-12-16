import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditionCard } from "@/components/digital/edition-card";
import { PrintButton } from "@/components/digital/print-button";
import { editionUrl, loadEditionByToken } from "@/lib/digital/edition-link";
import "@/components/digital/edition-card.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Scan to open the book", robots: { index: false, follow: false, nocache: true }, referrer: "no-referrer" };

/** Printable card with the QR code for a private Digital Edition link. */
export default async function EditionCardPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const edition = await loadEditionByToken(token);
  if (!edition) notFound();
  const cover = edition.source.photos.find((photo) => photo.isCover) ?? edition.source.photos[0] ?? null;
  return (
    <div className="ec-stage">
      <div className="ec-actions">
        <PrintButton />
      </div>
      <EditionCard
        name={edition.source.name}
        qrSrc={"/edition/" + token + "/qr"}
        url={editionUrl(token)}
        coverUrl={cover ? (cover.thumbUrl ?? cover.url) : null}
      />
    </div>
  );
}
