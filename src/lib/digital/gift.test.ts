import assert from "node:assert/strict";
import { test } from "node:test";
import { generateGiftCode, giftProductId, normalizeGiftCode, verifiedGift } from "./gift";

const buyer = "33333333-3333-4333-8333-333333333333";
const paid = (overrides: Record<string, unknown> = {}, meta: Record<string, string> = {}) => ({
  id: "cs_test_gift123",
  payment_status: "paid",
  amount_total: 497,
  currency: "usd",
  client_reference_id: buyer,
  payment_intent: "pi_gift",
  metadata: { product: giftProductId, user_id: buyer, ...meta },
  customer_details: { email: "giver@example.com" },
  ...overrides,
});

test("gift codes: twelve unambiguous characters in three groups, and typed codes are tidied", () => {
  for (let i = 0; i < 200; i += 1) {
    const code = generateGiftCode();
    assert.match(code, /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
    assert.equal(normalizeGiftCode(code.toLowerCase().replace(/-/g, " ")), code);
  }
  assert.equal(normalizeGiftCode("abcd-efgh-jkmn"), "ABCD-EFGH-JKMN");
  assert.equal(normalizeGiftCode("ABCD-EFGH-JKM"), null);
  assert.equal(normalizeGiftCode("ABCD-EFGH-JKM0"), null); // 0 and O, 1 and I are never used
  assert.equal(normalizeGiftCode(42), null);
});

test("a gift is recorded only when Stripe says paid at exactly the Digital Edition price", () => {
  const gift = verifiedGift(paid());
  assert.equal(gift?.amountCents, 497);
  assert.equal(gift?.buyerUserId, buyer);
  assert.equal(gift?.buyerEmail, "giver@example.com");
  assert.equal(verifiedGift(paid(), { userId: buyer })?.sessionId, "cs_test_gift123");
  assert.equal(verifiedGift(paid({ payment_status: "unpaid" })), null);
  assert.equal(verifiedGift(paid({ amount_total: 100 })), null);
  assert.equal(verifiedGift(paid({ currency: "eur" })), null);
  assert.equal(verifiedGift(paid({}, { product: "digital_edition" })), null);
  assert.equal(verifiedGift(paid({ client_reference_id: "someone-else" })), null);
  assert.equal(verifiedGift(paid(), { userId: "44444444-4444-4444-8444-444444444444" }), null);
});
