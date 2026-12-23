import { randomBytes } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { siteConfig } from "@/lib/config";

/**
 * Golden Owner's Weekly Note: validation, storage and the welcome email for the site email opt-in.
 * The email_subscribers table is service-role only (see supabase/migrations/20261221130000_email_subscribers.sql).
 */

export const NEWSLETTER_FROM_DEFAULT = "Golden Chronicle <alerts@goldenchronicle.com>";
const TIMEOUT_MS = 8000;

export function normalizeSubscriberEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length < 3 || email.length > 320) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return null;
  if (email.includes("..")) return null;
  return email;
}

export function cleanGoldenName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.replace(/\s+/g, " ").trim().slice(0, 80);
  return name.length > 0 ? name : null;
}

/** Only same-site paths are stored, e.g. "/library/golden-retriever-licking-me". */
export function cleanSourcePath(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const path = value.trim();
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || /[\s<>"']/.test(path)) return null;
  return path.slice(0, 300);
}

/** The hidden honeypot field is empty for people; bots often fill every field. */
export function honeypotTripped(value: unknown): boolean {
  return typeof value === "string" ? value.trim().length > 0 : value !== undefined && value !== null;
}

export function newUnsubscribeToken(): string {
  return randomBytes(24).toString("hex");
}

export function isUnsubscribeToken(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{48}$/.test(value);
}

export type ExistingSubscriber = { id: string; status: string; golden_name: string | null } | null;

export type SubscribeDecision =
  | { action: "insert" }
  | { action: "already"; updateGoldenName: boolean }
  | { action: "resubscribe" };

/** What to do when someone signs up, given any existing row for that email. */
export function decideSubscribe(existing: ExistingSubscriber, goldenName: string | null): SubscribeDecision {
  if (!existing) return { action: "insert" };
  if (existing.status === "unsubscribed") return { action: "resubscribe" };
  return { action: "already", updateGoldenName: Boolean(goldenName) && !existing.golden_name };
}

export type SubscribeResult =
  | { ok: true; state: "subscribed" | "already" | "resubscribed" | "ignored" }
  | { ok: false; status: 400 | 429 | 503; error: string };

type SubscribeInput = {
  email?: unknown;
  goldenName?: unknown;
  sourcePath?: unknown;
  website?: unknown; // honeypot
};

export type SubscribeDeps = {
  admin: SupabaseClient | null;
  sendWelcome?: (to: { email: string; goldenName: string | null; token: string }) => Promise<boolean>;
  now?: () => Date;
};

export async function subscribeEmail(input: SubscribeInput, deps: SubscribeDeps): Promise<SubscribeResult> {
  // Pretend success for bots so they do not learn the trap, but store nothing and send nothing.
  if (honeypotTripped(input.website)) return { ok: true, state: "ignored" };

  const email = normalizeSubscriberEmail(input.email);
  if (!email) return { ok: false, status: 400, error: "Please enter a valid email address." };
  const goldenName = cleanGoldenName(input.goldenName);
  const sourcePath = cleanSourcePath(input.sourcePath);

  const admin = deps.admin;
  if (!admin) return { ok: false, status: 503, error: "Sign-ups are not available right now. Please try again later." };

  const now = (deps.now ?? (() => new Date()))().toISOString();
  const { data: existing, error: readError } = await admin
    .from("email_subscribers")
    .select("id, status, golden_name, unsubscribe_token")
    .eq("email", email)
    .maybeSingle();
  if (readError) return { ok: false, status: 503, error: "Sign-ups are not available right now. Please try again later." };

  const decision = decideSubscribe(
    existing ? { id: existing.id, status: existing.status, golden_name: existing.golden_name } : null,
    goldenName,
  );

  let token: string;
  let state: "subscribed" | "already" | "resubscribed";
  if (decision.action === "insert") {
    token = newUnsubscribeToken();
    const { error } = await admin.from("email_subscribers").insert({
      email,
      golden_name: goldenName,
      source_path: sourcePath,
      status: "active",
      unsubscribe_token: token,
      subscribed_at: now,
    });
    if (error) {
      // Two sign-ups at the same moment: the unique email wins, and the second is treated as a duplicate.
      if (error.code === "23505") return { ok: true, state: "already" };
      return { ok: false, status: 503, error: "Sign-ups are not available right now. Please try again later." };
    }
    state = "subscribed";
  } else if (decision.action === "resubscribe") {
    token = newUnsubscribeToken();
    const { error } = await admin
      .from("email_subscribers")
      .update({
        status: "active",
        unsubscribe_token: token,
        subscribed_at: now,
        unsubscribed_at: null,
        updated_at: now,
        ...(goldenName ? { golden_name: goldenName } : {}),
        ...(sourcePath ? { source_path: sourcePath } : {}),
      })
      .eq("id", existing!.id);
    if (error) return { ok: false, status: 503, error: "Sign-ups are not available right now. Please try again later." };
    state = "resubscribed";
  } else {
    if (decision.updateGoldenName) {
      await admin.from("email_subscribers").update({ golden_name: goldenName, updated_at: now }).eq("id", existing!.id);
    }
    return { ok: true, state: "already" };
  }

  if (deps.sendWelcome) {
    const sent = await deps.sendWelcome({ email, goldenName: goldenName ?? existing?.golden_name ?? null, token }).catch(() => false);
    if (sent) await admin.from("email_subscribers").update({ welcome_sent_at: new Date().toISOString() }).eq("email", email);
  }
  return { ok: true, state };
}

export type UnsubscribeResult = "unsubscribed" | "already" | "invalid" | "unavailable";

export async function unsubscribeByToken(token: unknown, admin: SupabaseClient | null): Promise<UnsubscribeResult> {
  if (!isUnsubscribeToken(token)) return "invalid";
  if (!admin) return "unavailable";
  const { data, error } = await admin
    .from("email_subscribers")
    .select("id, status")
    .eq("unsubscribe_token", token)
    .maybeSingle();
  if (error) return "unavailable";
  if (!data) return "invalid";
  if (data.status === "unsubscribed") return "already";
  const now = new Date().toISOString();
  const { error: updateError } = await admin
    .from("email_subscribers")
    .update({ status: "unsubscribed", unsubscribed_at: now, updated_at: now })
    .eq("id", data.id);
  return updateError ? "unavailable" : "unsubscribed";
}

/** Small in-memory limiter per server instance: at most `limit` attempts per key per window. */
export function createRateLimiter(limit = 8, windowMs = 10 * 60 * 1000) {
  const hits = new Map<string, number[]>();
  return (key: string, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) hits.clear();
    return true;
  };
}

export const checklistItems: { title: string; text: string }[] = [
  { title: "Brush a few times a week", text: "More during spring and fall shedding. Check behind the ears, under the legs and along the feathering for tangles." },
  { title: "Check and clean the ears weekly", text: "Goldens' floppy ears trap moisture. Look for redness, odor or head shaking, especially after swimming." },
  { title: "Trim nails every 3 to 4 weeks", text: "If you hear clicking on the floor, they are due. Keep styptic powder nearby." },
  { title: "Brush teeth several times a week", text: "Use dog toothpaste only. Watch for bad breath or red gums." },
  { title: "Keep a healthy weight", text: "You should feel the ribs easily under a thin layer. Goldens love food, so measure meals and count treats." },
  { title: "Daily exercise and play", text: "Walks, fetch and sniff games keep body and mind busy. Ease off in extreme heat." },
  { title: "Fresh water, always", text: "Especially after exercise, and keep bowls clean." },
  { title: "Heartworm, flea and tick prevention", text: "Follow your vet's schedule for your area, and check the coat after hikes." },
  { title: "Yearly vet visit", text: "Twice a year for seniors. Ask about hip, elbow, eye and heart screening for the breed." },
  { title: "Know the warning signs", text: "A swollen belly with restlessness, collapse, trouble breathing, or repeated vomiting means call a vet right away." },
];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] ?? ch);
}

/** Endpoint that accepts the mail client's one-click POST. */
export function oneClickUnsubscribeUrl(token: string, base = siteConfig.url) {
  return base.replace(/\/$/, "") + "/api/newsletter/unsubscribe?token=" + encodeURIComponent(token);
}

export function unsubscribeUrl(token: string, base = siteConfig.url) {
  return base.replace(/\/$/, "") + "/unsubscribe?token=" + encodeURIComponent(token);
}

export function welcomeEmail(input: { goldenName: string | null; token: string; base?: string }) {
  const base = (input.base ?? siteConfig.url).replace(/\/$/, "");
  const unsub = unsubscribeUrl(input.token, base);
  const greeting = input.goldenName ? `Welcome, and hello to ${input.goldenName}!` : "Welcome!";
  const subject = "Your Golden Care Checklist from Golden Chronicle";

  const text =
    `${greeting}\n\n` +
    "Thank you for joining the Golden Owner's Weekly Note. Here is your Golden Care Checklist to keep:\n\n" +
    checklistItems.map((item, i) => `${i + 1}. ${item.title}: ${item.text}`).join("\n") +
    "\n\nEach week we'll send a short, practical note for every chapter of your Golden's life: care, training, health and a few favorite finds.\n\n" +
    `Visit Golden Chronicle: ${base}\n\n` +
    "This checklist is general guidance, not veterinary advice. Your veterinarian knows your Golden best.\n\n" +
    `Unsubscribe anytime: ${unsub}\n`;

  const items = checklistItems
    .map(
      (item) =>
        `<li style="margin:0 0 10px"><strong style="color:#1F4A38">${escapeHtml(item.title)}.</strong> <span style="color:#3b2a1a">${escapeHtml(item.text)}</span></li>`,
    )
    .join("");
  const html =
    '<div style="background:#f8f2e7;padding:24px 12px;font-family:Georgia,serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#fcf7ee;border:1px solid #e4d3b0;border-radius:16px;padding:28px">' +
    '<p style="margin:0 0 6px;font-family:Arial,sans-serif;font-size:12px;letter-spacing:2px;color:#6a4b2a;text-transform:uppercase">Golden Chronicle</p>' +
    `<h1 style="margin:0 0 12px;font-size:26px;color:#1F4A38">${escapeHtml(greeting)}</h1>` +
    '<p style="margin:0 0 18px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#3b2a1a">Thank you for joining the Golden Owner\'s Weekly Note. Here is your <strong>Golden Care Checklist</strong> to keep.</p>' +
    `<ol style="margin:0 0 18px;padding-left:22px;font-family:Arial,sans-serif;font-size:15px;line-height:1.55">${items}</ol>` +
    '<p style="margin:0 0 18px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#3b2a1a">Each week we\'ll send a short, practical note for every chapter of your Golden\'s life: care, training, health and a few favorite finds.</p>' +
    `<p style="margin:0 0 22px"><a href="${base}" style="display:inline-block;background:#1F4A38;color:#f8f2e7;text-decoration:none;font-family:Arial,sans-serif;font-size:15px;font-weight:bold;padding:12px 22px;border-radius:999px">Visit Golden Chronicle</a></p>` +
    '<p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:12px;line-height:1.5;color:#6a4b2a">This checklist is general guidance, not veterinary advice. Your veterinarian knows your Golden best.</p>' +
    `<p style="margin:0;font-family:Arial,sans-serif;font-size:12px;line-height:1.5;color:#6a4b2a">You are receiving this because you signed up at goldenchronicle.com. <a href="${unsub}" style="color:#6a4b2a">Unsubscribe</a>.</p>` +
    "</div></div>";

  return { subject, text, html, unsubscribeUrl: unsub };
}

/** Sends the welcome email through Resend. Returns false (never throws) when skipped or failed. */
export async function sendWelcomeEmail(
  to: { email: string; goldenName: string | null; token: string },
  options: { env?: Record<string, string | undefined>; fetchImpl?: typeof fetch } = {},
): Promise<boolean> {
  const env = options.env ?? process.env;
  const key = env.RESEND_API_KEY?.trim();
  if (!key) return false;
  const mail = welcomeEmail({ goldenName: to.goldenName, token: to.token });
  try {
    const response = await (options.fetchImpl ?? fetch)("https://api.resend.com/emails", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + key },
      body: JSON.stringify({
        from: env.NEWSLETTER_FROM?.trim() || env.OWNER_ALERT_FROM?.trim() || NEWSLETTER_FROM_DEFAULT,
        to: [to.email],
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        headers: {
          "List-Unsubscribe": "<" + oneClickUnsubscribeUrl(to.token) + ">",
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) console.error("Newsletter welcome email failed: HTTP " + response.status);
    return response.ok;
  } catch (error) {
    console.error("Newsletter welcome email failed: " + (error instanceof Error ? error.name : "error"));
    return false;
  }
}
