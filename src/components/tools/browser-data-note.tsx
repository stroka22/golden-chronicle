"use client";

import { useState } from "react";
import { dangerButtonClass, quietButtonClass } from "@/components/ui";

export function BrowserDataNote({ ready, error, onDelete }: { ready: boolean; error: string | null; onDelete: () => void }) {
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div className="rounded-xl border border-[var(--gc-line)] bg-[#fcf7ee] p-4 text-sm leading-6">
      <p><strong>Your data stays in this browser.</strong> No account or upload. Clearing this site’s browser storage also removes saved entries.</p>
      {!ready ? <p role="status">Loading browser data…</p> : null}
      {error ? <p role="alert" className="mt-2 font-semibold text-[#7a3030]">{error}</p> : null}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {confirming ? <>
          <span>Delete this tool’s saved data?</span>
          <button type="button" className={dangerButtonClass} onClick={() => { onDelete(); setConfirming(false); setMessage("This tool has been reset. Any deletion problem is shown above."); }}>Yes, delete</button>
          <button type="button" className={quietButtonClass} onClick={() => setConfirming(false)}>Cancel</button>
        </> : <button type="button" className={dangerButtonClass} disabled={!ready} onClick={() => setConfirming(true)}>Delete my data</button>}
      </div>
      <p role="status" className="mt-2">{message}</p>
    </div>
  );
}
