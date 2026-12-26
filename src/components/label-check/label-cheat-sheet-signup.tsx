"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import {
  CHEAT_SHEET_PDF_FILENAME,
  CHEAT_SHEET_PDF_PATH,
  CHEAT_SHEET_WEB_PATH,
  NEWSLETTER_SUBSCRIBE_ENDPOINT,
  interpretLeadMagnetResponse,
  leadMagnetPayload,
  looksLikeEmail,
  type LeadMagnetResponse,
} from "@/lib/lead-magnet";

/**
 * Lead magnet on /label-check: email sign-up through the existing newsletter endpoint,
 * then the printable Food Label Red-Flag Cheat Sheet download is revealed right away.
 */
export function LabelCheatSheetSignup({ className = "" }: { className?: string }) {
  const id = useId();
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    setError("");
    if (!looksLikeEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setState("sending");
    try {
      const response = await fetch(NEWSLETTER_SUBSCRIBE_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(leadMagnetPayload({ email, website, sourcePath: pathname })),
      });
      const data = (await response.json().catch(() => ({}))) as LeadMagnetResponse;
      const outcome = interpretLeadMagnetResponse(response.status, data);
      if (outcome.unlocked) {
        setMessage(outcome.message);
        setState("done");
      } else {
        setError(outcome.error);
        setState("idle");
      }
    } catch {
      setError("Something went wrong. Please check your connection and try again.");
      setState("idle");
    }
  }

  const inputTone =
    "min-h-12 w-full rounded-xl border border-[#D9A441]/70 bg-white px-4 text-base text-[#3B2A1A] placeholder:text-[#6A4B2A]/70";

  return (
    <section
      id="food-label-cheat-sheet"
      aria-labelledby={id + "-heading"}
      data-pagefind-ignore=""
      data-lead-magnet="label-cheat-sheet"
      className={`print:hidden mt-8 overflow-hidden rounded-3xl border border-[#D9A441]/60 bg-[#FCF7EE] ${className}`}
    >
      <div className="grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:gap-7 sm:p-7">
        <div className="flex items-center gap-4 sm:block">
          <Image
            src="/images/lead-magnet/golden-retriever-food-label-cheat-sheet-preview.png"
            alt="Preview of the Golden Retriever Food Label Red-Flag Cheat Sheet printable"
            width={468}
            height={605}
            className="h-auto w-24 shrink-0 rounded-lg border border-[#D9A441]/60 shadow-[0_8px_20px_rgba(59,42,26,0.14)] sm:w-40"
          />
          <div className="sm:hidden" aria-hidden="true">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8E2C3F] uppercase">Free printable</p>
            <p className="mt-1 font-serif text-2xl leading-tight text-[#1F4A38]">Food Label Red-Flag Cheat Sheet</p>
          </div>
        </div>

        <div>
          <p className="hidden text-xs font-semibold tracking-[0.2em] text-[#8E2C3F] uppercase sm:block">Free printable for Golden owners</p>
          <h2 id={id + "-heading"} className="sr-only sm:not-sr-only sm:mt-1 sm:font-serif sm:text-3xl sm:leading-tight sm:text-[#1F4A38]">
            Golden Retriever Food Label Red-Flag Cheat Sheet
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)] sm:mt-3 sm:text-base sm:leading-7">
            One printable page: 5 label red flags to spot fast, 4 green flags for Goldens, and a quick sensitivity checklist.
            Enter your email and the download appears right here.
          </p>

          {state === "done" ? (
            <div className="mt-4 rounded-2xl border border-[#1F4A38]/30 bg-[#1F4A38]/5 p-4" role="status">
              <p className="flex items-start gap-2 text-sm leading-6 font-semibold text-[#1F4A38]">
                <span aria-hidden="true">✓</span>
                <span>{message}</span>
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <a
                  href={CHEAT_SHEET_PDF_PATH}
                  download={CHEAT_SHEET_PDF_FILENAME}
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#1F4A38] px-5 text-sm font-semibold text-[#F8F2E7] no-underline hover:bg-[#18392B]"
                >
                  Download the cheat sheet (PDF)
                </a>
                <Link
                  href={CHEAT_SHEET_WEB_PATH}
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#1F4A38]/40 px-5 text-sm font-semibold text-[#1F4A38] no-underline hover:bg-[#1F4A38]/5"
                >
                  Open printable web view
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="relative mt-4" noValidate>
              <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
                <label className="block">
                  <span className="sr-only">Email address</span>
                  <input
                    type="email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? id + "-error" : undefined}
                    className={inputTone}
                  />
                </label>
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#8E2C3F] px-5 text-sm font-semibold whitespace-nowrap text-[#F8F2E7] hover:bg-[#7A2536] disabled:opacity-70"
                >
                  {state === "sending" ? "Sending…" : "Get the free cheat sheet"}
                </button>
              </div>
              {/* Honeypot: hidden from people and screen readers. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                </label>
              </div>
              {error ? (
                <p id={id + "-error"} role="alert" className="mt-2 text-sm font-semibold text-[#8E2C3F]">
                  {error}
                </p>
              ) : null}
              <p className="mt-2 text-xs leading-5 text-[var(--gc-brown-soft)]">
                You&apos;ll also get the Golden Owner&apos;s Weekly Note. No spam. Unsubscribe anytime. See our{" "}
                <Link href="/privacy" className="underline underline-offset-2">privacy page</Link>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
