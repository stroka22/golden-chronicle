"use client";

import { useState } from "react";

export function CopyLink({ url }: { url: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Copied.");
    } catch {
      setMessage("Select the link and copy it.");
    }
  }

  return (
    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
      <input
        readOnly
        value={url}
        aria-label="Secret link"
        className="min-h-11 w-full rounded-lg border border-[#e4d3b0] bg-white px-3 text-sm text-[var(--gc-brown-deep)]"
        onFocus={(event) => event.currentTarget.select()}
      />
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[var(--gc-accent)] px-4 text-sm font-semibold text-[var(--gc-accent)]"
      >
        Copy link
      </button>
      {message ? (
        <p role="status" className="self-center text-sm text-[var(--gc-brown-soft)]">
          {message}
        </p>
      ) : null}
    </div>
  );
}
