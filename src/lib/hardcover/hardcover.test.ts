import assert from "node:assert/strict";
import { test } from "node:test";
import { checkoutReadiness } from "@/lib/digital/checkout";
import {
  createHardcoverCheckout,
  hardcoverRecordingReady,
  hardcoverStatus,
  verifiedHardcoverOrder,
  type HardcoverSession,
} from "./checkout";
import { hardcoverOrderCents, hardcoverPrice, keepsakePageCount, parseHardcoverQuantity } from "./products";
import { checkPrintQuality, effectivePpi, photoFrameInches, printQuality } from "./print-quality";

const allSettings = {
  STRIPE_SECRET_KEY: "sk_test_x",
  STRIPE_HARDCOVER_8X8_PRICE_ID: "price_8x8",
  STRIPE_HARDCOVER_10X10_PRICE_ID: "price_10x10",
  STRIPE_HARDCOVER_EXTRA_PAGE_PRICE_ID: "price_extra",
  STRIPE_WEBHOOK_SECRET: "whsec_x",
  SUPABASE_SERVICE_ROLE_KEY: "service",
};
const ids = {
  chronicle: "11111111-1111-4111-8111-111111111111",
  book: "22222222-2222-4222-8222-222222222222",
  user: "33333333-3333-4333-8333-333333333333",
};

function paid(overrides: Partial<HardcoverSession> = {}, meta: Record<string, string> = {}): HardcoverSession {
  return {
    id: "cs_test_abc123",
    payment_status: "paid",
    amount_subtotal: 4900,
    amount_total: 4900,
    currency: "usd",
    client_reference_id: ids.book,
    payment_intent: "pi_123",
    metadata: { product: "hardcover_book", chronicle_id: ids.chronicle, book_id: ids.book, user_id: ids.user, size: "8x8", page_count: "30", ...meta },
    customer_details: { email: "a@example.com", phone: "+13215550100" },
    collected_information: {
      shipping_details: { name: "Pat Owner", address: { line1: "1 Main St", line2: null, city: "Orlando", state: "FL", postal_code: "32801", country: "US" } },
    },
    ...overrides,
  };
}

test("prices: $49 and $69, up to 40 pages included, $1 for each page above", () => {
  assert.equal(hardcoverPrice("8x8", 1).totalCents, 4900);
  assert.equal(hardcoverPrice("8x8", 40).totalCents, 4900);
  assert.equal(hardcoverPrice("8x8", 41).totalCents, 5000);
  assert.equal(hardcoverPrice("10x10", 40).totalCents, 6900);
  const big = hardcoverPrice("10x10", 101);
  assert.equal(big.extraPages, 61);
  assert.equal(big.totalCents, 6900 + 6100);
  assert.throws(() => hardcoverPrice("8x8", 0));
  assert.throws(() => hardcoverPrice("8x8", 2.5));
});

test("page count is the title page plus complete photograph pages only", () => {
  assert.equal(keepsakePageCount([]), 1);
  assert.equal(
    keepsakePageCount([
      { layout: "full_bleed", photoIds: ["a"] },
      { layout: "two_up", photoIds: ["b", "c"] },
      { layout: "two_up", photoIds: ["d"] },
      { layout: "photo_caption", photoIds: [] },
    ]),
    3,
  );
});

test("closed by default, and closed while the open switch is anything but true, even with every Stripe setting", () => {
  assert.deepEqual(hardcoverStatus({}), { open: false, reason: "closed" });
  assert.deepEqual(hardcoverStatus(allSettings), { open: false, reason: "closed" });
  for (const value of ["", "false", "0", "yes", "1", "off"]) {
    assert.deepEqual(hardcoverStatus({ ...allSettings, HARDCOVER_CHECKOUT_OPEN: value }), { open: false, reason: "closed" });
  }
});

test("open only with the switch on and every setting present", () => {
  assert.deepEqual(hardcoverStatus({ ...allSettings, HARDCOVER_CHECKOUT_OPEN: "true" }), { open: true });
  const missing = hardcoverStatus({ HARDCOVER_CHECKOUT_OPEN: "true", STRIPE_SECRET_KEY: "sk_test_x" });
  assert.equal(missing.open, false);
  assert.equal(missing.open === false && missing.reason, "not_configured");
  const badPrice = hardcoverStatus({ ...allSettings, STRIPE_HARDCOVER_8X8_PRICE_ID: "prod_nope", HARDCOVER_CHECKOUT_OPEN: "true" });
  assert.equal(badPrice.open, false);
});

test("starting a checkout is refused while closed, before any request to Stripe", async () => {
  const before = { ...process.env };
  try {
    Object.assign(process.env, allSettings);
    delete process.env.HARDCOVER_CHECKOUT_OPEN;
    await assert.rejects(
      createHardcoverCheckout({ chronicleId: ids.chronicle, bookId: ids.book, userId: ids.user, email: null, origin: "https://example.com", size: "8x8", pageCount: 10 }),
      /closed/,
    );
  } finally {
    for (const key of Object.keys(allSettings)) {
      if (before[key] === undefined) delete process.env[key];
      else process.env[key] = before[key];
    }
  }
});

test("the Digital Edition readiness does not depend on any hardcover setting", () => {
  const digital = { STRIPE_SECRET_KEY: "sk", STRIPE_DIGITAL_EDITION_PRICE_ID: "price_1Abc", STRIPE_WEBHOOK_SECRET: "wh", SUPABASE_SERVICE_ROLE_KEY: "svc" };
  assert.deepEqual(checkoutReadiness(digital), { ready: true });
  assert.equal(hardcoverStatus(digital).open, false);
  assert.equal(hardcoverRecordingReady(digital), true);
  assert.equal(hardcoverRecordingReady({}), false);
});

test("a paid session at the exact price is accepted, with its US address", () => {
  const order = verifiedHardcoverOrder(paid(), { userId: ids.user });
  assert.ok(order);
  assert.equal(order.size, "8x8");
  assert.equal(order.subtotalCents, 4900);
  assert.equal(order.extraPages, 0);
  assert.equal(order.ship.state, "FL");
  assert.equal(order.email, "a@example.com");
});

test("extra pages are part of the exact price", () => {
  const session = paid({ amount_subtotal: 7400, amount_total: 7400 }, { size: "10x10", page_count: "45" });
  const order = verifiedHardcoverOrder(session);
  assert.ok(order);
  assert.equal(order.extraPages, 5);
  assert.equal(order.subtotalCents, 7400);
  assert.equal(verifiedHardcoverOrder(paid({}, { size: "10x10", page_count: "45" })), null);
});

test("the older Stripe shape (shipping_details at the top) is read too", () => {
  const session = paid({ collected_information: null, shipping_details: { name: "Pat", address: { line1: "1 Main", city: "Orlando", state: "FL", postal_code: "32801", country: "US" } } });
  assert.ok(verifiedHardcoverOrder(session));
});

test("anything else is refused", () => {
  assert.equal(verifiedHardcoverOrder(paid({ payment_status: "unpaid" })), null);
  assert.equal(verifiedHardcoverOrder(paid({ amount_subtotal: 4800, amount_total: 4800 })), null);
  assert.equal(verifiedHardcoverOrder(paid({ currency: "eur" })), null);
  assert.equal(verifiedHardcoverOrder(paid({}, { product: "digital_edition" })), null);
  assert.equal(verifiedHardcoverOrder(paid({}, { size: "12x12" })), null);
  assert.equal(verifiedHardcoverOrder(paid({}, { page_count: "0" })), null);
  assert.equal(verifiedHardcoverOrder(paid({}, { page_count: "abc" })), null);
  assert.equal(verifiedHardcoverOrder(paid({ client_reference_id: "other" })), null);
  assert.equal(verifiedHardcoverOrder(paid(), { userId: "44444444-4444-4444-8444-444444444444" }), null);
  assert.equal(verifiedHardcoverOrder(paid({ collected_information: null })), null);
  const ca = { shipping_details: { name: "Pat", address: { line1: "1 Main", city: "Toronto", state: "ON", postal_code: "M5V", country: "CA" } } };
  assert.equal(verifiedHardcoverOrder(paid({ collected_information: ca })), null);
  assert.equal(verifiedHardcoverOrder(paid({ metadata: { product: "hardcover_book" } })), null);
});

test("print check: a full-size phone photo is fine on both sizes; a small one is flagged", () => {
  const pages = [
    { layout: "full_bleed" as const, photoIds: ["big"] },
    { layout: "two_up" as const, photoIds: ["small", "nosize"] },
    { layout: "photo_caption" as const, photoIds: ["mid"] },
  ];
  const photos = [
    { id: "big", width: 2400, height: 1800 },
    { id: "small", width: 640, height: 480 },
    { id: "nosize", width: null, height: null },
    { id: "mid", width: 1200, height: 900 },
  ];
  const eight = checkPrintQuality(pages, photos, 8);
  assert.deepEqual(eight.soft.map((item) => [item.photoId, item.page]), [["small", 3]]);
  assert.equal(eight.unknown, 1);
  const ten = checkPrintQuality(pages, photos, 10);
  assert.deepEqual(ten.soft.map((item) => [item.photoId, item.page]), [["small", 3], ["mid", 4]]);
  assert.ok(checkPrintQuality([{ layout: "full_bleed", photoIds: ["big"] }], photos, 10).soft.length === 0);
  assert.ok(effectivePpi(2400, 1800, photoFrameInches("full_bleed", 8)) >= printQuality.warnBelowPpi);
});

test("copies: each copy is charged the full book price, and the paid amount must match", () => {
  assert.equal(hardcoverOrderCents(hardcoverPrice("8x8", 30), 3), 14700);
  assert.equal(hardcoverOrderCents(hardcoverPrice("10x10", 45), 2), 14800);
  assert.throws(() => hardcoverOrderCents(hardcoverPrice("8x8", 30), 6));
  assert.throws(() => hardcoverOrderCents(hardcoverPrice("8x8", 30), 0));
  assert.equal(parseHardcoverQuantity(undefined), 1);
  assert.equal(parseHardcoverQuantity("5"), 5);
  assert.equal(parseHardcoverQuantity("6"), null);
  assert.equal(parseHardcoverQuantity("1.5"), null);
  const three = verifiedHardcoverOrder(paid({ amount_subtotal: 14700, amount_total: 14700 }, { quantity: "3" }));
  assert.equal(three?.quantity, 3);
  assert.equal(three?.subtotalCents, 14700);
  assert.equal(verifiedHardcoverOrder(paid({}, { quantity: "3" })), null);
  assert.equal(verifiedHardcoverOrder(paid({ amount_subtotal: 14700, amount_total: 14700 }, { quantity: "9" })), null);
  assert.equal(verifiedHardcoverOrder(paid())?.quantity, 1);
});

