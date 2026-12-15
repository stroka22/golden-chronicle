import { stripeRequest, type CheckoutSession } from "@/lib/digital/checkout";
import { hardcoverOrderCents, hardcoverPrice, hardcoverProductId, isHardcoverSize, parseHardcoverQuantity, type HardcoverSizeId } from "@/lib/hardcover/products";

/**
 * Stripe Checkout for the hardbound book. It is closed unless BOTH are true:
 *  1. HARDCOVER_CHECKOUT_OPEN is exactly "true". This is a deliberate switch, separate from the
 *     Stripe keys, because no print partner is connected yet. Leave it unset until one is.
 *  2. Every setting below is present. The three price ids are created in Stripe by Brian's say-so,
 *     not by this code.
 * Recording a paid order (webhook, return page) does not depend on the open switch: if Stripe says
 * someone paid, the order is always written down.
 */
export const hardcoverOpenFlag = "HARDCOVER_CHECKOUT_OPEN";

export const hardcoverSettings = [
  "STRIPE_SECRET_KEY",
  "STRIPE_HARDCOVER_8X8_PRICE_ID",
  "STRIPE_HARDCOVER_10X10_PRICE_ID",
  "STRIPE_HARDCOVER_EXTRA_PAGE_PRICE_ID",
  "STRIPE_WEBHOOK_SECRET",
  "SUPABASE_SERVICE_ROLE_KEY",
] as const;

export type HardcoverStatus =
  | { open: true }
  | { open: false; reason: "closed" }
  | { open: false; reason: "not_configured"; missing: string[] };

export function hardcoverStatus(env: Record<string, string | undefined> = process.env): HardcoverStatus {
  if (env[hardcoverOpenFlag]?.trim().toLowerCase() !== "true") return { open: false, reason: "closed" };
  const missing: string[] = hardcoverSettings.filter((name) => !env[name]?.trim());
  for (const name of hardcoverSettings) {
    const value = env[name]?.trim();
    if (value && name.endsWith("_PRICE_ID") && !/^price_[A-Za-z0-9]+$/.test(value)) missing.push(name + " (not a price id)");
  }
  return missing.length === 0 ? { open: true } : { open: false, reason: "not_configured", missing };
}

/** What recording a paid order needs, whether or not ordering is open. */
export function hardcoverRecordingReady(env: Record<string, string | undefined> = process.env) {
  return Boolean(env.STRIPE_SECRET_KEY?.trim() && env.SUPABASE_SERVICE_ROLE_KEY?.trim());
}

type Address = {
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  state?: string | null;
  postal_code?: string | null;
  country?: string | null;
};
type ShipTo = { name?: string | null; address?: Address | null };

export type HardcoverSession = CheckoutSession & {
  amount_subtotal?: number | null;
  customer_details?: { email?: string | null; phone?: string | null } | null;
  /** Older Stripe API versions put the address here. */
  shipping_details?: ShipTo | null;
  /** Newer API versions put it here. */
  collected_information?: { shipping_details?: ShipTo | null } | null;
};

export type VerifiedHardcoverOrder = {
  sessionId: string;
  chronicleId: string;
  bookId: string;
  userId: string;
  size: HardcoverSizeId;
  pageCount: number;
  extraPages: number;
  /** Copies of the book in this order (1 to 5). */
  quantity: number;
  subtotalCents: number;
  totalCents: number;
  currency: string;
  paymentIntent: string | null;
  email: string | null;
  phone: string | null;
  ship: { name: string; line1: string; line2: string | null; city: string; state: string; postalCode: string; country: "US" };
};

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const text = (value: string | null | undefined) => (typeof value === "string" ? value.trim() : "");

/**
 * Accepts only a paid session for this product, whose goods total is exactly the price of the size
 * and page count named in its own metadata, shipping to a complete US address, for this owner.
 */
export function verifiedHardcoverOrder(session: HardcoverSession, expected?: { userId?: string }): VerifiedHardcoverOrder | null {
  const meta = session.metadata ?? {};
  if (session.payment_status !== "paid") return null;
  if (meta.product !== hardcoverProductId) return null;
  if (!isHardcoverSize(meta.size)) return null;
  const pageCount = Number(meta.page_count);
  if (!/^\d{1,3}$/.test(meta.page_count ?? "") || pageCount < 1) return null;
  const { chronicle_id: chronicleId, book_id: bookId, user_id: userId } = meta;
  if (!chronicleId || !bookId || !userId || !uuid.test(chronicleId) || !uuid.test(bookId) || !uuid.test(userId)) return null;
  if (session.client_reference_id !== bookId) return null;
  if (expected?.userId && expected.userId !== userId) return null;
  const quantity = parseHardcoverQuantity(meta.quantity);
  if (quantity === null) return null;
  const price = hardcoverPrice(meta.size, pageCount);
  const goodsCents = hardcoverOrderCents(price, quantity);
  if ((session.currency ?? "").toLowerCase() !== price.currency) return null;
  const subtotal = session.amount_subtotal ?? session.amount_total;
  if (subtotal !== goodsCents) return null;
  const to = session.collected_information?.shipping_details ?? session.shipping_details ?? null;
  const address = to?.address;
  const name = text(to?.name);
  if (!address || !name || text(address.country).toUpperCase() !== "US") return null;
  const line1 = text(address.line1);
  const city = text(address.city);
  const state = text(address.state);
  const postalCode = text(address.postal_code);
  if (!line1 || !city || !state || !postalCode) return null;
  const intent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  return {
    sessionId: session.id,
    chronicleId,
    bookId,
    userId,
    size: meta.size,
    pageCount,
    extraPages: price.extraPages,
    quantity,
    subtotalCents: goodsCents,
    totalCents: typeof session.amount_total === "number" ? session.amount_total : goodsCents,
    currency: price.currency,
    paymentIntent: intent,
    email: text(session.customer_details?.email) || null,
    phone: text(session.customer_details?.phone) || null,
    ship: { name, line1, line2: text(address.line2) || null, city, state, postalCode, country: "US" },
  };
}

function priceIdFor(size: HardcoverSizeId) {
  return (size === "8x8" ? process.env.STRIPE_HARDCOVER_8X8_PRICE_ID : process.env.STRIPE_HARDCOVER_10X10_PRICE_ID)?.trim() ?? "";
}

/**
 * Starts a Checkout Session for one to five copies of a hardbound book (same book, same size). Refuses unless ordering is open. Shipping is
 * free within the US, so no shipping rate is created: Stripe only collects a US address (and phone,
 * for the carrier).
 */
export async function createHardcoverCheckout(input: {
  chronicleId: string;
  bookId: string;
  userId: string;
  email: string | null;
  origin: string;
  size: HardcoverSizeId;
  pageCount: number;
  quantity?: number;
}) {
  if (!hardcoverStatus().open) throw new Error("Hardcover checkout is closed.");
  const quantity = input.quantity ?? 1;
  const price = hardcoverPrice(input.size, input.pageCount);
  hardcoverOrderCents(price, quantity); // throws outside 1 to 5
  const back = input.origin + "/dashboard/chronicles/" + input.chronicleId + "/book?book=" + input.bookId;
  const body = new URLSearchParams({
    mode: "payment",
    "line_items[0][price]": priceIdFor(input.size),
    "line_items[0][quantity]": String(quantity),
    client_reference_id: input.bookId,
    "metadata[product]": hardcoverProductId,
    "metadata[chronicle_id]": input.chronicleId,
    "metadata[book_id]": input.bookId,
    "metadata[user_id]": input.userId,
    "metadata[size]": input.size,
    "metadata[page_count]": String(input.pageCount),
    "metadata[quantity]": String(quantity),
    "payment_intent_data[metadata][product]": hardcoverProductId,
    "payment_intent_data[metadata][book_id]": input.bookId,
    "shipping_address_collection[allowed_countries][0]": "US",
    "phone_number_collection[enabled]": "true",
    success_url: input.origin + "/api/hardcover/checkout/return?session_id={CHECKOUT_SESSION_ID}",
    cancel_url: back + "&checkout=cancelled",
  });
  if (price.extraPages > 0) {
    body.set("line_items[1][price]", process.env.STRIPE_HARDCOVER_EXTRA_PAGE_PRICE_ID?.trim() ?? "");
    body.set("line_items[1][quantity]", String(price.extraPages * quantity));
  }
  if (input.email) body.set("customer_email", input.email);
  return stripeRequest<CheckoutSession>("checkout/sessions", { method: "POST", body });
}
