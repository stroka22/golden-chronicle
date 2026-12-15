import { createHmac, timingSafeEqual } from "node:crypto";
import { digitalEdition } from "@/lib/digital/products";

/**
 * Stripe Checkout for the Digital Edition, over Stripe's REST API (no SDK). Nothing here charges
 * anyone until every setting below exists in the environment. The site never marks a purchase paid
 * on its own: a purchase is recorded only from a Checkout Session that Stripe reports as paid, for
 * the exact Digital Edition amount, read back from Stripe with the secret key (or a signed webhook).
 */
export const checkoutSettings = [
  "STRIPE_SECRET_KEY",
  "STRIPE_DIGITAL_EDITION_PRICE_ID",
  "STRIPE_WEBHOOK_SECRET",
  "SUPABASE_SERVICE_ROLE_KEY",
] as const;

export type CheckoutReadiness = { ready: true } | { ready: false; missing: string[] };

export function checkoutReadiness(env: Record<string, string | undefined> = process.env): CheckoutReadiness {
  const missing: string[] = checkoutSettings.filter((name) => !env[name]?.trim());
  const price = env.STRIPE_DIGITAL_EDITION_PRICE_ID?.trim();
  if (price && !/^price_[A-Za-z0-9]+$/.test(price)) missing.push("STRIPE_DIGITAL_EDITION_PRICE_ID (not a price id)");
  return missing.length === 0 ? { ready: true } : { ready: false, missing };
}

export type CheckoutSession = {
  id: string;
  url?: string | null;
  payment_status?: string;
  status?: string;
  amount_total?: number | null;
  currency?: string | null;
  client_reference_id?: string | null;
  payment_intent?: string | { id: string } | null;
  metadata?: Record<string, string> | null;
};

export type VerifiedPurchase = {
  sessionId: string;
  chronicleId: string;
  userId: string;
  amountCents: number;
  currency: string;
  paymentIntent: string | null;
};

/** Accepts only a paid session for this product, at $4.97, that names the Chronicle and its owner. */
export function verifiedPurchase(session: CheckoutSession, expected?: { chronicleId?: string; userId?: string }): VerifiedPurchase | null {
  const meta = session.metadata ?? {};
  if (session.payment_status !== "paid") return null;
  if (meta.product !== digitalEdition.id) return null;
  if (session.amount_total !== digitalEdition.priceCents) return null;
  if ((session.currency ?? "").toLowerCase() !== digitalEdition.currency) return null;
  const chronicleId = meta.chronicle_id;
  const userId = meta.user_id;
  if (!chronicleId || !userId || session.client_reference_id !== chronicleId) return null;
  if (expected?.chronicleId && expected.chronicleId !== chronicleId) return null;
  if (expected?.userId && expected.userId !== userId) return null;
  const intent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  return { sessionId: session.id, chronicleId, userId, amountCents: digitalEdition.priceCents, currency: digitalEdition.currency, paymentIntent: intent };
}

/** Stripe webhook signature check (the Stripe-Signature header, v1 scheme, five-minute tolerance). */
export function verifyStripeSignature(payload: string, header: string | null, secret: string, nowSeconds = Math.floor(Date.now() / 1000), toleranceSeconds = 300) {
  if (!header || !secret) return false;
  const parts = header.split(",").map((part) => part.trim().split("="));
  const timestamp = Number(parts.find(([key]) => key === "t")?.[1]);
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value ?? "");
  if (!Number.isFinite(timestamp) || signatures.length === 0) return false;
  if (Math.abs(nowSeconds - timestamp) > toleranceSeconds) return false;
  const expected = createHmac("sha256", secret).update(timestamp + "." + payload).digest();
  return signatures.some((signature) => {
    if (!/^[0-9a-f]{64}$/.test(signature)) return false;
    const given = Buffer.from(signature, "hex");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

export async function stripeRequest<T>(path: string, init: { method: "GET" | "POST"; body?: URLSearchParams }): Promise<T> {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) throw new Error("Stripe is not configured.");
  const response = await fetch("https://api.stripe.com/v1/" + path, {
    method: init.method,
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: init.body?.toString(),
    cache: "no-store",
  });
  const data = (await response.json().catch(() => null)) as (T & { error?: { message?: string } }) | null;
  if (!response.ok || !data) {
    throw new Error("Stripe request failed (" + response.status + ")" + (data?.error?.message ? ": " + data.error.message : ""));
  }
  return data;
}

export async function createEditionCheckout(input: { chronicleId: string; userId: string; email: string | null; origin: string }) {
  const price = process.env.STRIPE_DIGITAL_EDITION_PRICE_ID?.trim() ?? "";
  const back = input.origin + "/dashboard/chronicles/" + input.chronicleId + "/digital";
  const body = new URLSearchParams({
    mode: "payment",
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1",
    client_reference_id: input.chronicleId,
    "metadata[product]": digitalEdition.id,
    "metadata[chronicle_id]": input.chronicleId,
    "metadata[user_id]": input.userId,
    "payment_intent_data[metadata][product]": digitalEdition.id,
    "payment_intent_data[metadata][chronicle_id]": input.chronicleId,
    success_url: input.origin + "/api/digital/checkout/return?session_id={CHECKOUT_SESSION_ID}",
    cancel_url: back + "?checkout=cancelled",
  });
  if (input.email) body.set("customer_email", input.email);
  return stripeRequest<CheckoutSession>("checkout/sessions", { method: "POST", body });
}

export async function retrieveCheckoutSession(sessionId: string) {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return null;
  return stripeRequest<CheckoutSession>("checkout/sessions/" + encodeURIComponent(sessionId), { method: "GET" });
}
