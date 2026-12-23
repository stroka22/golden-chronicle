import { EditionSeal } from "@/components/digital/edition-seal";

/** The printable "Scan to open [Name]'s book" card: a 5 × 7 inch card styled like the book's cover. */
export function EditionCard({ name, qrSrc, url, coverUrl }: { name: string; qrSrc: string; url: string; coverUrl: string | null }) {
  const shown = url.replace(/^https?:\/\//, "");
  return (
    <div className="ec-card">
      <div className="ec-frame">
        <EditionSeal size={64} onDark />
        <p className="ec-kicker">The Digital Edition</p>
        {coverUrl ? (
          <div className="ec-photo">
            {/* eslint-disable-next-line @next/next/no-img-element -- signed storage URL or sample */}
            <img src={coverUrl} alt="" />
          </div>
        ) : null}
        <h1 className="ec-title">Scan to open {name}&apos;s book</h1>
        <div className="ec-qr">
          {/* eslint-disable-next-line @next/next/no-img-element -- generated PNG from our own route */}
          <img src={qrSrc} alt={"QR code that opens " + name + "'s Digital Edition"} />
        </div>
        <p className="ec-url">{shown}</p>
        <p className="ec-foot">Point your phone&apos;s camera at the code · Golden Chronicle</p>
      </div>
    </div>
  );
}
