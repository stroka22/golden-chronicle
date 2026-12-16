"use client";

import { useState } from "react";

/**
 * Share tools for a Digital Edition's private link: the phone/desktop share sheet (navigator.share),
 * falling back to copying the link; a Copy link button with "Copied" feedback; the QR code,
 * downloadable as a PNG; and the printable "Scan to open" card.
 */
export function EditionShare({
  url,
  name,
  qrSrc,
  cardHref,
  tone = "light",
}: {
  url: string;
  name: string;
  /** PNG of the QR code, generated on our own server. */
  qrSrc: string;
  /** Printable card page. */
  cardHref: string;
  tone?: "light" | "dark";
}) {
  const [message, setMessage] = useState("");
  const [showQr, setShowQr] = useState(false);
  const title = name + "'s Digital Edition · Golden Chronicle";
  const text = "Turn the pages of " + name + "'s Golden Chronicle Digital Edition.";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Copied");
    } catch {
      setMessage("Select the link and copy it.");
    }
  }

  async function share() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copy();
    setMessage((current) => (current === "Copied" ? "Sharing isn't available here, so the link was copied." : current));
  }

  const dark = tone === "dark";
  const primary = "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold no-underline " + (dark ? "bg-[#E3BD6B] text-[#1F3D2E]" : "bg-[#1F3D2E] text-[#F8F2E7]");
  const secondary =
    "inline-flex min-h-11 items-center justify-center rounded-full border px-5 text-sm font-semibold no-underline " +
    (dark ? "border-[#E3BD6B] text-[#F8F2E7]" : "border-[#1F3D2E] text-[#1F3D2E]");

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={share} className={primary}>
          Share
        </button>
        <button type="button" onClick={copy} className={secondary}>
          Copy link
        </button>
        <button type="button" onClick={() => setShowQr((value) => !value)} aria-expanded={showQr} className={secondary}>
          QR code
        </button>
        {message ? (
          <p role="status" className={"text-sm font-semibold " + (dark ? "text-[#E3BD6B]" : "text-[#1F3D2E]")}>
            {message}
          </p>
        ) : null}
      </div>
      <label className="sr-only" htmlFor="edition-share-url">
        Private edition link
      </label>
      <input
        id="edition-share-url"
        readOnly
        value={url}
        onFocus={(event) => event.currentTarget.select()}
        className="mt-3 min-h-11 w-full rounded-lg border border-[#e4d3b0] bg-white px-3 text-sm text-[#3b2a1a]"
      />
      {showQr ? (
        <div className={"mt-3 flex flex-col items-center gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center " + (dark ? "border-[#E3BD6B]/40 bg-[#F8F2E7] text-[#3b2a1a]" : "border-[var(--gc-line)] bg-[#fcf7ee]")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- generated PNG from our own route */}
          <img src={qrSrc} alt={"QR code that opens " + name + "'s Digital Edition"} width={160} height={160} className="size-40 rounded-lg border border-[#e4d3b0] bg-[#F8F2E7]" />
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <p className="font-serif text-lg text-[#1F3D2E]">Scan to open {name}&apos;s book</p>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              <a href={qrSrc} download={name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-edition-qr.png"} className={secondary.replace("text-[#F8F2E7]", "text-[#1F3D2E]").replace("border-[#E3BD6B]", "border-[#1F3D2E]")}>
                Download QR (PNG)
              </a>
              <a href={cardHref} target="_blank" rel="noreferrer" className={secondary.replace("text-[#F8F2E7]", "text-[#1F3D2E]").replace("border-[#E3BD6B]", "border-[#1F3D2E]")}>
                Printable card
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
