import { notFound } from "next/navigation";
import { EditionCard } from "@/components/digital/edition-card";
import { PrintButton } from "@/components/digital/print-button";
import "@/components/digital/edition-card.css";

/** Development only: the printable card with sample content. */
export default function SampleCardPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="ec-stage">
      <div className="ec-actions">
        <PrintButton />
      </div>
      <EditionCard
        name="Barley"
        qrSrc="/keepsake/preview/digital/share/qr"
        url="https://www.goldenchronicle.com/edition/sample"
        coverUrl="/sample/keepsake/thumbs/01.jpg"
      />
    </div>
  );
}
