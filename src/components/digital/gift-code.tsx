"use client";

import { useState } from "react";

/** A gift code with a copy button. */
export function GiftCode({ code, redeemed }: { code: string; redeemed: boolean }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Copied.");
    } catch {
      setMessage("Select the code and copy it.");
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        readOnly
        value={code}
        aria-label="Gift code"
        onFocus={(event) => event.currentTarget.select()}
        className="min-h-11 w-full max-w-[17rem] rounded-lg border border-[#e4d3b0] bg-white px-3 font-mono text-base tracking-[0.12em] text-[var(--gc-brown-deep)]"
      />
      {redeemed ? (
        <span className="text-sm font-semibold text-[#2f5d46]">Redeemed</span>
      ) : (
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[var(--gc-accent)] px-4 text-sm font-semibold text-[var(--gc-accent)]"
        >
          Copy code
        </button>
      )}
      {message ? (
        <span role="status" className="text-sm text-[var(--gc-brown-soft)]">
          {message}
        </span>
      ) : null}
    </div>
  );
}
