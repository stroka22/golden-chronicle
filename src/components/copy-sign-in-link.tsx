"use client";

import { useEffect, useState } from "react";
import { quietButtonClass } from "@/components/ui";

// For a sign-in page that opened inside an email app: lets the owner copy this page's
// address and paste it into Safari (or their normal browser) before tapping Continue.
export function CopySignInLink({ path }: { path: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    setUrl(window.location.origin + path);
  }, [path]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <details className="mt-10 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3">
      <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">
        Opened inside your email app? Sign in in your browser instead
      </summary>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Tapping Continue here signs you in only inside the email app. To use your browser, copy this link{" "}
        <strong>before</strong> tapping Continue, paste it into Safari (or your usual browser), and tap Continue there.
      </p>
      <label className="mt-3 grid gap-1 text-sm font-semibold" htmlFor="signin-link">
        This sign-in link
        <input
          id="signin-link"
          readOnly
          value={url}
          onFocus={(event) => event.currentTarget.select()}
          className="min-h-11 w-full rounded-lg border border-[#e4d3b0] bg-white/90 px-3 py-2 text-sm font-normal text-[#3b2a1a]"
        />
      </label>
      <button type="button" onClick={copy} className={quietButtonClass + " mt-3"}>
        {copied === "copied" ? "Copied" : "Copy link"}
      </button>
      <p role="status" className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        {copied === "failed" ? "Copying did not work. Press and hold the link above to copy it." : ""}
      </p>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        If the email shows a code, you can also go to the Sign in page in your browser and enter the code there.
      </p>
    </details>
  );
}
