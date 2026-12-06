"use client";

import { useState } from "react";
import { labelClass, inputClass, quietButtonClass } from "@/components/ui";

export function CopyText({ text, label = "Copy result" }: { text: string; label?: string }) {
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setManual(false);
      setStatus("Copied as text.");
    } catch {
      setManual(true);
      setStatus("Clipboard access is unavailable. Select and copy the text below.");
    }
  }
  return (
    <div>
      <button type="button" className={quietButtonClass} onClick={copy}>{label}</button>
      <span role="status" className="ml-2 text-sm">{status}</span>
      {manual ? <label className={`${labelClass} mt-2`}>
        Text to copy
        <textarea readOnly value={text} className={inputClass} rows={3} onFocus={(event) => event.target.select()} />
      </label> : null}
    </div>
  );
}
