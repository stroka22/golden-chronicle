"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";

type Variant = "card" | "band" | "footer";

const copy = {
  card: {
    kicker: "Free for Golden owners",
    title: "The Golden Owner's Weekly Note",
    text: "Get a free Golden Care Checklist in your inbox now, then a short, practical note each week for every chapter of your Golden's life.",
    button: "Send my checklist",
  },
  band: {
    kicker: "Free for Golden owners",
    title: "The Golden Owner's Weekly Note",
    text: "Sign up and we'll email you a free Golden Care Checklist right away, followed by one short, practical note each week on care, training and health.",
    button: "Send my checklist",
  },
  footer: {
    kicker: "Free checklist",
    title: "Get the free Golden Care Checklist",
    text: "Plus the Golden Owner's Weekly Note: one short, practical email each week.",
    button: "Subscribe",
  },
} as const;

export function NewsletterSignup({ variant = "card", className = "" }: { variant?: Variant; className?: string }) {
  const id = useId();
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [goldenName, setGoldenName] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const c = copy[variant];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    setError("");
    setState("sending");
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, goldenName, website, sourcePath: pathname }),
      });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; error?: string };
      if (response.ok && data.ok) {
        setMessage(data.message ?? "You're on the list! Your Golden Care Checklist is on its way to your inbox.");
        setState("done");
      } else {
        setError(data.error ?? "Something went wrong. Please try again.");
        setState("idle");
      }
    } catch {
      setError("Something went wrong. Please check your connection and try again.");
      setState("idle");
    }
  }

  const dark = variant === "band";
  const shell =
    variant === "band"
      ? "rounded-3xl border border-[#1F4A38] bg-[#1F4A38] px-5 py-8 text-[#F8F2E7] sm:px-10 sm:py-10"
      : variant === "footer"
        ? "rounded-2xl border border-[var(--gc-line)] bg-white/60 px-4 py-5 sm:px-6"
        : "mt-10 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-5 py-6 sm:px-7";

  const inputTone = "min-h-12 w-full rounded-xl border border-[#D9A441]/70 bg-white px-4 text-base text-[#3B2A1A] placeholder:text-[#6A4B2A]/70";

  return (
    <section aria-labelledby={id + "-heading"} data-pagefind-ignore="" className={`print:hidden ${shell} ${className}`} data-newsletter={variant}>
      <div className={variant === "footer" ? "grid gap-4 md:grid-cols-[1fr_auto] md:items-center" : variant === "band" ? "grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center" : ""}>
        <div>
          <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${dark ? "text-[#F0C977]" : "text-[var(--gc-brown-soft)]"}`}>{c.kicker}</p>
          <h2 id={id + "-heading"} className={`mt-2 font-serif ${variant === "footer" ? "text-xl" : "text-2xl sm:text-3xl"} ${dark ? "text-[#F8F2E7]" : "text-[var(--gc-brown-deep)]"}`}>
            {c.title}
          </h2>
          <p className={`mt-2 text-sm leading-6 sm:text-base sm:leading-7 ${dark ? "text-[#F8F2E7]/90" : "text-[var(--gc-brown-soft)]"}`}>{c.text}</p>
        </div>

        {state === "done" ? (
          <p role="status" className={`mt-4 flex items-start gap-3 text-left rounded-xl border px-4 py-3 text-sm leading-6 font-semibold ${variant === "footer" ? "md:mt-0" : ""} ${dark ? "border-[#F0C977]/60 bg-[#18392B] text-[#F8F2E7]" : "border-[#1F4A38]/40 bg-[#1F4A38]/5 text-[#1F4A38]"} ${variant === "card" ? "" : "md:mt-0"}`}>
            <span aria-hidden="true">✓</span>
            <span>{message}</span>
          </p>
        ) : (
          <form onSubmit={submit} className={`${variant === "card" ? "mt-4" : ""} ${variant === "footer" ? "md:w-[26rem]" : ""}`} noValidate>
            <div className="grid gap-2">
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
            {variant !== "footer" ? (
              <label className="block">
                <span className="sr-only">Your Golden&apos;s name (optional)</span>
                <input
                  type="text"
                  name="goldenName"
                  maxLength={80}
                  autoComplete="off"
                  value={goldenName}
                  onChange={(e) => setGoldenName(e.target.value)}
                  placeholder="Your Golden's name (optional)"
                  className={inputTone}
                />
              </label>
            ) : null}
              <button
                type="submit"
                disabled={state === "sending"}
                className={`inline-flex min-h-12 items-center justify-center rounded-xl px-5 text-sm font-semibold whitespace-nowrap disabled:opacity-70 ${
                  dark ? "bg-[#D9A441] text-[#2B1E12] hover:bg-[#E3B556]" : "bg-[#8E2C3F] text-[#F8F2E7] hover:bg-[#7A2536]"
                }`}
              >
                {state === "sending" ? "Sending…" : c.button}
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
              <p id={id + "-error"} role="alert" className={`mt-2 text-sm font-semibold ${dark ? "text-[#F0C977]" : "text-[#8E2C3F]"}`}>
                {error}
              </p>
            ) : null}
            <p className={`mt-2 text-xs leading-5 ${dark ? "text-[#F8F2E7]/75" : "text-[var(--gc-brown-soft)]"}`}>
              No spam. Unsubscribe anytime. See our{" "}
              <Link href="/privacy" className="underline underline-offset-2">privacy page</Link>.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

const footerHiddenPrefixes = ["/admin", "/dashboard", "/unsubscribe", "/login", "/signup", "/auth"];

/** Footer opt-in, hidden on private, account and unsubscribe pages. */
export function FooterNewsletterSignup({ className = "" }: { className?: string }) {
  const pathname = usePathname() ?? "";
  if (footerHiddenPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(prefix + "/"))) return null;
  return <NewsletterSignup variant="footer" className={className} />;
}
