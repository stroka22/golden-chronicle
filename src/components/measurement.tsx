"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Loads GA4 only when a measurement ID was configured for this build. */
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const id = JSON.stringify(measurementId);
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${id},{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}

/**
 * Counts clicks on outbound links marked rel="sponsored" or data-affiliate="true".
 * Insurer quote buttons and eBay Partner Network searches use rel="sponsored".
 * The event is the site name, the page left from, and the link text. No quote or price is sent.
 */
export function OutboundClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const rel = anchor.rel.split(/\s+/);
      const sponsored = rel.includes("sponsored") || anchor.dataset.affiliate === "true";
      if (!sponsored) return;

      let host = "";
      try {
        host = new URL(anchor.href).hostname.replace(/^www\./, "");
      } catch {
        return;
      }
      const payload = {
        host,
        path: window.location.pathname,
        label: (anchor.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80),
      };
      try {
        track("affiliate_click", payload);
      } catch {
        // Measurement must not interrupt the visit.
      }
      window.gtag?.("event", "affiliate_click", payload);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
