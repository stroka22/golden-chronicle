import { after } from "next/server";
import { siteConfig } from "@/lib/config";

/**
 * Owner alerts for Brian: a new Chronicle, or a completed Digital Edition purchase, gift, or
 * hardbound order. Each alert goes to the Grok Bot webhook (chat) and by email through Resend.
 * Both are best-effort: missing settings mean that channel is skipped, and no failure ever
 * reaches the Chronicle or purchase flow that triggered the alert.
 *
 * Settings (server only):
 *   OWNER_ALERT_WEBHOOK_URL, OWNER_ALERT_WEBHOOK_SECRET  -> chat alert
 *   RESEND_API_KEY, OWNER_ALERT_EMAIL                    -> email alert
 *   OWNER_ALERT_FROM (optional, default "Golden Chronicle <alerts@goldenchronicle.com>")
 */

export type OwnerAlert =
  | {
      type: "chronicle.created";
      chronicleName: string;
      slug: string;
      privacy: string;
      status: string;
      ownerEmail: string | null;
      at: string;
    }
  | {
      type: "purchase.digital";
      amountCents: number;
      currency: string;
      chronicleName: string | null;
      slug: string | null;
      buyerEmail: string | null;
      sessionId: string;
      at: string;
    }
  | {
      type: "purchase.gift";
      amountCents: number;
      currency: string;
      giftCode: string | null;
      buyerEmail: string | null;
      sessionId: string;
      at: string;
    }
  | {
      type: "purchase.hardcover";
      amountCents: number;
      currency: string;
      size: string;
      quantity: number;
      chronicleName: string | null;
      slug: string | null;
      shipName: string | null;
      buyerEmail: string | null;
      sessionId: string;
      at: string;
    };

export type AlertEnv = Record<string, string | undefined>;

const DEFAULT_FROM = "Golden Chronicle <alerts@goldenchronicle.com>";
const TIMEOUT_MS = 5000;

export function formatAmount(cents: number, currency = "usd") {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
  } catch {
    return "$" + (cents / 100).toFixed(2);
  }
}

function privacyLabel(privacy: string) {
  if (privacy === "public") return "Public";
  if (privacy === "link") return "Secret link (unlisted)";
  return "Private";
}

function statusLabel(status: string) {
  return status === "in_loving_memory" ? "In loving memory" : "Living";
}

function sizeLabel(size: string) {
  if (size === "8x8") return '8 × 8 in';
  if (size === "10x10") return '10 × 10 in';
  return size;
}

function when(at: string) {
  const date = new Date(at);
  if (Number.isNaN(date.getTime())) return at;
  return (
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date) + " ET"
  );
}

function chronicleUrl(slug: string | null) {
  return slug ? siteConfig.url.replace(/\/$/, "") + "/registry/" + slug : null;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] ?? ch);
}

/** Subject line plus label/value rows, shared by the text and HTML email. */
export function formatAlert(alert: OwnerAlert): { subject: string; rows: [string, string][] } {
  switch (alert.type) {
    case "chronicle.created": {
      const rows: [string, string][] = [
        ["Golden", alert.chronicleName],
        ["Page name", alert.slug],
        ["Privacy", privacyLabel(alert.privacy)],
        ["Status", statusLabel(alert.status)],
        ["Owner email", alert.ownerEmail ?? "Not available"],
      ];
      const url = chronicleUrl(alert.slug);
      if (alert.privacy === "public" && url) rows.push(["Public page", url]);
      rows.push(["When", when(alert.at)]);
      return { subject: "New Chronicle: " + alert.chronicleName, rows };
    }
    case "purchase.digital": {
      const amount = formatAmount(alert.amountCents, alert.currency);
      return {
        subject: "Purchase: Digital Edition " + amount + (alert.chronicleName ? " for " + alert.chronicleName : ""),
        rows: [
          ["Product", "Digital Edition"],
          ["Amount", amount],
          ["Chronicle", alert.chronicleName ?? "Unknown"],
          ["Page name", alert.slug ?? "Unknown"],
          ["Buyer email", alert.buyerEmail ?? "Not available"],
          ["Stripe session", alert.sessionId],
          ["When", when(alert.at)],
        ],
      };
    }
    case "purchase.gift": {
      const amount = formatAmount(alert.amountCents, alert.currency);
      return {
        subject: "Purchase: Digital Edition gift " + amount,
        rows: [
          ["Product", "Digital Edition gift"],
          ["Amount", amount],
          ["Gift code", alert.giftCode ?? "Not available"],
          ["Buyer email", alert.buyerEmail ?? "Not available"],
          ["Stripe session", alert.sessionId],
          ["When", when(alert.at)],
        ],
      };
    }
    case "purchase.hardcover": {
      const amount = formatAmount(alert.amountCents, alert.currency);
      return {
        subject: "Order: Hardbound Chronicle " + amount + (alert.chronicleName ? " for " + alert.chronicleName : ""),
        rows: [
          ["Product", "Hardbound Chronicle"],
          ["Amount", amount],
          ["Size", sizeLabel(alert.size)],
          ["Quantity", String(alert.quantity)],
          ["Chronicle", alert.chronicleName ?? "Unknown"],
          ["Page name", alert.slug ?? "Unknown"],
          ["Ship to", alert.shipName ?? "Not available"],
          ["Buyer email", alert.buyerEmail ?? "Not available"],
          ["Stripe session", alert.sessionId],
          ["When", when(alert.at)],
        ],
      };
    }
  }
}

export function alertText(alert: OwnerAlert) {
  const { subject, rows } = formatAlert(alert);
  return subject + "\n\n" + rows.map(([label, value]) => label + ": " + value).join("\n") + "\n";
}

export function alertHtml(alert: OwnerAlert) {
  const { subject, rows } = formatAlert(alert);
  const body = rows
    .map(
      ([label, value]) =>
        '<tr><td style="padding:6px 12px 6px 0;color:#7a6a58;white-space:nowrap;vertical-align:top">' +
        escapeHtml(label) +
        '</td><td style="padding:6px 0;color:#3b2f25">' +
        escapeHtml(value) +
        "</td></tr>",
    )
    .join("");
  return (
    '<div style="font-family:Georgia,serif;background:#fcf7ee;padding:24px">' +
    '<p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;color:#7a6a58;text-transform:uppercase">Golden Chronicle</p>' +
    '<h1 style="margin:0 0 16px;font-size:22px;color:#143047">' +
    escapeHtml(subject) +
    '</h1><table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">' +
    body +
    "</table></div>"
  );
}

/** JSON sent to the Grok Bot webhook: the event fields plus a readable summary. */
export function webhookPayload(alert: OwnerAlert) {
  const { subject, rows } = formatAlert(alert);
  return { event: alert.type, summary: subject, details: Object.fromEntries(rows), ...alert };
}

type Delivery = { channel: "webhook" | "email"; status: "sent" | "skipped" | "failed"; detail?: string };

async function postWebhook(alert: OwnerAlert, env: AlertEnv, fetchImpl: typeof fetch): Promise<Delivery> {
  const url = env.OWNER_ALERT_WEBHOOK_URL?.trim();
  const secret = env.OWNER_ALERT_WEBHOOK_SECRET?.trim();
  if (!url || !secret) return { channel: "webhook", status: "skipped" };
  try {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + secret },
      body: JSON.stringify(webhookPayload(alert)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok
      ? { channel: "webhook", status: "sent" }
      : { channel: "webhook", status: "failed", detail: "HTTP " + response.status };
  } catch (error) {
    return { channel: "webhook", status: "failed", detail: error instanceof Error ? error.name : "error" };
  }
}

async function sendEmail(alert: OwnerAlert, env: AlertEnv, fetchImpl: typeof fetch): Promise<Delivery> {
  const key = env.RESEND_API_KEY?.trim();
  const to = env.OWNER_ALERT_EMAIL?.trim();
  if (!key || !to) return { channel: "email", status: "skipped" };
  const { subject } = formatAlert(alert);
  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + key },
      body: JSON.stringify({
        from: env.OWNER_ALERT_FROM?.trim() || DEFAULT_FROM,
        to: to.split(",").map((item) => item.trim()).filter(Boolean),
        subject,
        text: alertText(alert),
        html: alertHtml(alert),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok
      ? { channel: "email", status: "sent" }
      : { channel: "email", status: "failed", detail: "HTTP " + response.status };
  } catch (error) {
    return { channel: "email", status: "failed", detail: error instanceof Error ? error.name : "error" };
  }
}

/** Sends both channels. Never throws. */
export async function deliverOwnerAlert(
  alert: OwnerAlert,
  options: { env?: AlertEnv; fetchImpl?: typeof fetch } = {},
): Promise<Delivery[]> {
  const env = options.env ?? process.env;
  const fetchImpl = options.fetchImpl ?? fetch;
  const results = await Promise.allSettled([postWebhook(alert, env, fetchImpl), sendEmail(alert, env, fetchImpl)]);
  const deliveries = results.map((result, index): Delivery =>
    result.status === "fulfilled"
      ? result.value
      : { channel: index === 0 ? "webhook" : "email", status: "failed", detail: "rejected" },
  );
  for (const delivery of deliveries) {
    if (delivery.status === "failed") {
      console.error("Owner alert " + alert.type + " " + delivery.channel + " failed: " + (delivery.detail ?? ""));
    }
  }
  return deliveries;
}

/**
 * Queues an alert to run after the response is sent, so it never slows down or breaks the
 * Chronicle or purchase flow. Outside a request (tests, scripts) it runs in the background.
 */
export function notifyOwner(alert: OwnerAlert) {
  try {
    after(() => deliverOwnerAlert(alert));
  } catch {
    void deliverOwnerAlert(alert).catch(() => undefined);
  }
}

export function nowIso() {
  return new Date().toISOString();
}
