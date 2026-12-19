import { randomInt } from "node:crypto";
import type { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { recordEditionPurchase } from "@/lib/digital/access";
import { stripeRequest, type CheckoutSession } from "@/lib/digital/checkout";
import { digitalEdition } from "@/lib/digital/products";
import { notifyOwner, nowIso } from "@/lib/owner-alerts";

/**
 * The Digital Edition as a gift. Same price and same Stripe price id as buying it for your own
 * Chronicle; nothing new is priced here. A gift is recorded only from a Checkout Session that Stripe
 * reports as paid for exactly the Digital Edition amount. The buyer gets a code to pass on; the
 * recipient (who needs a free account and a Chronicle) redeems it on that Chronicle's Digital
 * keepsakes page. No email is sent by the site.
 */
export const giftProductId = "digital_edition_gift" as const;

const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const codePattern = /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function generateGiftCode() {
  const chars = Array.from({ length: 12 }, () => alphabet[randomInt(alphabet.length)]);
  return chars.slice(0, 4).join("") + "-" + chars.slice(4, 8).join("") + "-" + chars.slice(8).join("");
}

/** "abcd efgh-jkmn" or "ABCDEFGHJKMN" become "ABCD-EFGH-JKMN"; anything else is null. */
export function normalizeGiftCode(input: unknown) {
  if (typeof input !== "string") return null;
  const bare = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (bare.length !== 12) return null;
  const code = bare.slice(0, 4) + "-" + bare.slice(4, 8) + "-" + bare.slice(8);
  return codePattern.test(code) ? code : null;
}

export type VerifiedGift = {
  sessionId: string;
  buyerUserId: string;
  buyerEmail: string | null;
  amountCents: number;
  currency: string;
  paymentIntent: string | null;
};

type GiftSession = CheckoutSession & { customer_details?: { email?: string | null } | null };

/** Accepts only a paid gift session at exactly the Digital Edition price, for the buyer it names. */
export function verifiedGift(session: GiftSession, expected?: { userId?: string }): VerifiedGift | null {
  const meta = session.metadata ?? {};
  if (session.payment_status !== "paid") return null;
  if (meta.product !== giftProductId) return null;
  if (session.amount_total !== digitalEdition.priceCents) return null;
  if ((session.currency ?? "").toLowerCase() !== digitalEdition.currency) return null;
  const buyer = meta.user_id;
  if (!buyer || !uuid.test(buyer) || session.client_reference_id !== buyer) return null;
  if (expected?.userId && expected.userId !== buyer) return null;
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(session.id)) return null;
  const intent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  const email = session.customer_details?.email?.trim() || null;
  return { sessionId: session.id, buyerUserId: buyer, buyerEmail: email, amountCents: digitalEdition.priceCents, currency: digitalEdition.currency, paymentIntent: intent };
}

export async function createGiftCheckout(input: { userId: string; email: string | null; origin: string }) {
  const price = process.env.STRIPE_DIGITAL_EDITION_PRICE_ID?.trim() ?? "";
  const body = new URLSearchParams({
    mode: "payment",
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1",
    client_reference_id: input.userId,
    "metadata[product]": giftProductId,
    "metadata[user_id]": input.userId,
    "payment_intent_data[metadata][product]": giftProductId,
    success_url: input.origin + "/api/digital/gift/return?session_id={CHECKOUT_SESSION_ID}",
    cancel_url: input.origin + "/gift?checkout=cancelled",
  });
  if (input.email) body.set("customer_email", input.email);
  return stripeRequest<CheckoutSession>("checkout/sessions", { method: "POST", body });
}

/** Records a gift Stripe confirmed as paid. Safe to call twice for one session; returns its code. */
export async function recordGift(gift: VerifiedGift) {
  const admin = createAdminClient();
  if (!admin) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set.");
  let inserted = false;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const { data: rows, error } = await admin.from("digital_gifts").upsert(
      {
        code: generateGiftCode(),
        buyer_user_id: gift.buyerUserId,
        buyer_email: gift.buyerEmail,
        product: digitalEdition.id,
        amount_cents: gift.amountCents,
        currency: gift.currency,
        stripe_checkout_session_id: gift.sessionId,
        stripe_payment_intent_id: gift.paymentIntent,
        paid_at: new Date().toISOString(),
      },
      { onConflict: "stripe_checkout_session_id", ignoreDuplicates: true },
    ).select("id");
    if (!error) {
      inserted = (rows ?? []).length > 0;
      break;
    }
    // A clash on the code itself (vanishingly rare) gets a new code; anything else is a real error.
    if (!/digital_gifts_code_key/.test(error.message) || attempt === 2) throw new Error(error.message);
  }
  const { data, error } = await admin.from("digital_gifts").select("code").eq("stripe_checkout_session_id", gift.sessionId).maybeSingle();
  if (error) throw new Error(error.message);
  const code = (data?.code as string | undefined) ?? null;
  // Only the call that inserted the gift alerts, so the webhook and the return page never both alert.
  if (inserted) {
    try {
      notifyOwner({
        type: "purchase.gift",
        amountCents: gift.amountCents,
        currency: gift.currency,
        giftCode: code,
        buyerEmail: gift.buyerEmail,
        sessionId: gift.sessionId,
        at: nowIso(),
      });
    } catch (alertError) {
      console.error(alertError instanceof Error ? alertError.message : alertError);
    }
  }
  return code;
}

export type GiftRow = { code: string; paidAt: string | null; redeemedAt: string | null };

type SupabaseServer = NonNullable<Awaited<ReturnType<typeof createClient>>>;

/** Gifts the signed-in buyer has bought (RLS limits the table to their own rows). */
export async function loadMyGifts(supabase: SupabaseServer): Promise<{ gifts: GiftRow[]; problem: boolean }> {
  const { data, error } = await supabase.from("digital_gifts").select("code, paid_at, redeemed_at").order("created_at", { ascending: false }).limit(50);
  if (error) return { gifts: [], problem: true };
  return {
    gifts: (data ?? []).map((row) => ({ code: row.code as string, paidAt: (row.paid_at as string | null) ?? null, redeemedAt: (row.redeemed_at as string | null) ?? null })),
    problem: false,
  };
}

export type RedeemResult = "redeemed" | "unknown" | "used" | "already_owned" | "error";

/**
 * Redeems a code on a Chronicle the signed-in user owns. The claim is a single conditional update
 * (only while unredeemed), so a code can never unlock two Chronicles. The Chronicle then gets a normal
 * paid Digital Edition row carrying the gift's Stripe session id and the amount Stripe charged.
 */
export async function redeemGift(input: { code: string; chronicleId: string; userId: string }): Promise<RedeemResult> {
  const admin = createAdminClient();
  if (!admin) return "error";
  const { data: chronicle } = await admin.from("chronicles").select("id, owner_id").eq("id", input.chronicleId).maybeSingle();
  if (!chronicle || chronicle.owner_id !== input.userId) return "error";
  const { data: owned } = await admin
    .from("digital_purchases")
    .select("id")
    .eq("chronicle_id", input.chronicleId)
    .eq("product", digitalEdition.id)
    .eq("status", "paid")
    .limit(1);
  if ((owned ?? []).length > 0) return "already_owned";
  const { data: gift, error: findError } = await admin
    .from("digital_gifts")
    .select("id, redeemed_at")
    .eq("code", input.code)
    .maybeSingle();
  if (findError) return "error";
  if (!gift) return "unknown";
  if (gift.redeemed_at) return "used";
  const { data: claimed, error: claimError } = await admin
    .from("digital_gifts")
    .update({ redeemed_by: input.userId, redeemed_chronicle_id: input.chronicleId, redeemed_at: new Date().toISOString() })
    .eq("id", gift.id)
    .is("redeemed_at", null)
    .select("id, amount_cents, currency, stripe_checkout_session_id, stripe_payment_intent_id")
    .maybeSingle();
  if (claimError) return "error";
  if (!claimed) return "used";
  try {
    await recordEditionPurchase({
      sessionId: claimed.stripe_checkout_session_id as string,
      chronicleId: input.chronicleId,
      userId: input.userId,
      amountCents: claimed.amount_cents as number,
      currency: claimed.currency as string,
      paymentIntent: (claimed.stripe_payment_intent_id as string | null) ?? null,
    }, { alert: false });
    return "redeemed";
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    // Give the code back so it can be tried again.
    await admin.from("digital_gifts").update({ redeemed_by: null, redeemed_chronicle_id: null, redeemed_at: null }).eq("id", gift.id);
    return "error";
  }
}
