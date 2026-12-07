"use client";

import { useState } from "react";
import { dangerButtonClass, quietButtonClass } from "@/components/ui";

/** Browser-storage note plus a confirmed "Reset my scores" action for the games room. */
export function GamesDataNote({
  ready, error, onReset, scopeLabel, scopeNote,
}: {
  ready: boolean; error: string | null; onReset: () => void; scopeLabel: string; scopeNote: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div className="rounded-xl border border-[var(--gc-line)] bg-[#fcf7ee] p-4 text-sm leading-6">
      <p><strong>Your scores stay in this browser.</strong> No accounts, no leaderboards, and scores are not uploaded. {scopeNote}</p>
      {!ready ? <p role="status">Loading saved scores…</p> : null}
      {error ? <p role="alert" className="mt-2 font-semibold text-[#7a3030]">{error}</p> : null}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {confirming ? <>
          <span>Reset {scopeLabel}?</span>
          <button type="button" className={dangerButtonClass} onClick={() => { onReset(); setConfirming(false); setMessage("Saved scores have been reset."); }}>Yes, reset my scores</button>
          <button type="button" className={quietButtonClass} onClick={() => setConfirming(false)}>Cancel</button>
        </> : <button type="button" className={dangerButtonClass} disabled={!ready} onClick={() => setConfirming(true)}>Reset my scores</button>}
      </div>
      <p role="status" className="mt-2">{message}</p>
    </div>
  );
}
