import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { blankPagesNeeded, coverLayout, interiorPageSize, printPageCount, rpiSpecs, rpiUnitPrice, spineWidth } from "@/lib/hardcover/rpi-spec";
import { buildRpiOrderRequest, readRpiOrder, rpiConfig, rpiWebhookSecrets, verifyRpiSignature, webhookPatch } from "@/lib/hardcover/rpi";
import { isHardcoverAdmin } from "@/lib/hardcover/admin";

const small = rpiSpecs["8x8"];
const large = rpiSpecs["10x10"];

test("print pages: at least 20, always even", () => {
  assert.equal(printPageCount(1, small), 20);
  assert.equal(printPageCount(20, small), 20);
  assert.equal(printPageCount(21, small), 22);
  assert.equal(printPageCount(25, small), 26);
  assert.equal(printPageCount(40, large), 40);
  assert.equal(printPageCount(41, large), 42);
  assert.equal(blankPagesNeeded(12, small), 8);
  assert.equal(blankPagesNeeded(25, small), 1);
  assert.equal(blankPagesNeeded(40, small), 0);
  assert.throws(() => printPageCount(551, small));
});

test("spine width follows RPI's table at every boundary", () => {
  const table: [number, number][] = [
    [20, 19.152], [60, 19.152], [62, 31.896], [130, 31.896], [132, 44.64], [200, 44.64],
    [202, 57.384], [270, 57.384], [272, 70.128], [340, 70.128], [342, 82.872], [410, 82.872],
    [412, 95.76], [480, 95.76], [482, 108.36], [550, 108.36],
  ];
  for (const [pages, width] of table) {
    assert.equal(spineWidth(pages, small), width, pages + " pages");
    assert.equal(spineWidth(pages, large), width, pages + " pages (10.75)");
  }
  assert.throws(() => spineWidth(19, small));
  assert.throws(() => spineWidth(21, small));
});

test("interior page is trim plus 0.125 in bleed on every side", () => {
  assert.deepEqual(interiorPageSize(small), { width: 594, height: 594 });
  assert.deepEqual(interiorPageSize(large), { width: 792, height: 792 });
});

test("wraparound cover: wrap + board + spine + board + wrap", () => {
  const eight = coverLayout(26, small);
  assert.equal(eight.width, 54 + 594 + 19.152 + 594 + 54);
  assert.equal(eight.height, 54 + 594 + 54);
  const big = coverLayout(100, large);
  assert.equal(big.width, 54 + 792 + 31.896 + 792 + 54);
  assert.equal(big.height, 900);
});

test("RPI unit price: base for 20 pages plus per extra page", () => {
  assert.equal(rpiUnitPrice(20, small), 12.6);
  assert.equal(rpiUnitPrice(40, small), 14.4);
  assert.equal(rpiUnitPrice(40, large), 18);
});

test("SKUs are RPI's square hardcover photo books", () => {
  assert.match(small.manufacturingSku, /^BKPH_HCIW_STD_8\.000x8\.000IN_/);
  assert.match(large.manufacturingSku, /^BKPH_HCIW_STD_10\.750x10\.750IN_/);
});

test("webhook signature: base64 HMAC-SHA256 of the raw body", () => {
  const body = JSON.stringify({ source: "OrderShipped", data: {} });
  const sign = (secret: string, text = body) => createHmac("sha256", secret).update(text).digest("base64");
  assert.equal(verifyRpiSignature(body, sign("sandbox-secret"), ["sandbox-secret"]), true);
  assert.equal(verifyRpiSignature(body, sign("live"), ["sandbox-secret", "live"]), true);
  assert.equal(verifyRpiSignature(body, sign("other"), ["sandbox-secret"]), false);
  assert.equal(verifyRpiSignature(body + " ", sign("sandbox-secret"), ["sandbox-secret"]), false);
  assert.equal(verifyRpiSignature(body, null, ["sandbox-secret"]), false);
  assert.equal(verifyRpiSignature(body, "not base64 !!", ["sandbox-secret"]), false);
  assert.equal(verifyRpiSignature(body, sign("x"), []), false);
  assert.deepEqual(rpiWebhookSecrets({ RPI_WEBHOOK_SECRET: " a , b ," }), ["a", "b"]);
  assert.deepEqual(rpiWebhookSecrets({}), []);
});

test("config is off without a key and only talks https", () => {
  assert.equal(rpiConfig({}).ready, false);
  const on = rpiConfig({ RPI_API_KEY: "abc" });
  assert.equal(on.ready, true);
  if (on.ready) {
    assert.equal(on.authorization, "Basic abc");
    assert.equal(on.base, "https://open.api.rpiprint.com");
  }
  assert.equal(rpiConfig({ RPI_API_KEY: "abc", RPI_API_BASE: "http://example.com" }).ready, false);
});

test("order request carries SKU, files, copies and address", () => {
  const body = buildRpiOrderRequest({
    orderId: "11111111-2222-3333-4444-555555555555",
    sku: small.manufacturingSku,
    quantity: 2,
    unitCents: 4900,
    title: "Barley",
    ship: { name: "Pat Doe", line1: "1 Main St", line2: null, city: "Orlando", state: "FL", postalCode: "32801", country: "US", phone: null },
    files: { coverUrl: "https://x/cover.pdf", gutsUrl: "https://x/interior.pdf" },
    webhookUrl: "https://goldenchronicle.com/api/hardcover/rpi-webhook",
    shipping: "standard",
  });
  assert.equal(body.customerOrderId, "gc-11111111-2222-3333-4444-555555555555");
  assert.ok(body.customerOrderId.length <= 40);
  assert.equal(body.payload, "11111111-2222-3333-4444-555555555555");
  assert.equal(body.orderItems[0].quantity, 2);
  assert.equal(body.orderItems[0].retailPrice, "49.00");
  assert.deepEqual(body.orderItems[0].product, { coverUrl: "https://x/cover.pdf", gutsUrl: "https://x/interior.pdf" });
  assert.equal((body.destination as Record<string, unknown>).regionCode, "FL");
  assert.equal("state" in body.destination, false);
  assert.equal(body.webhookUrl, "https://goldenchronicle.com/api/hardcover/rpi-webhook");
  const local = buildRpiOrderRequest({ ...{ orderId: "a", sku: "s", quantity: 1, unitCents: 100, title: "t", files: { coverUrl: "c", gutsUrl: "g" }, shipping: "standard" }, ship: { name: "n", line1: "l", line2: null, city: "c", state: "Ontario", postalCode: "p", country: "CA", phone: null }, webhookUrl: "http://localhost:3000/x" });
  assert.equal("webhookUrl" in local, false);
  assert.equal((local.destination as Record<string, unknown>).state, "Ontario");
});

test("webhook events move the order forward, never back", () => {
  const shipped = readRpiOrder({
    order: { customerOrderId: "gc-1", payload: "1", status: "SHIPPED" },
    shipmentTracking: [{ masterTrackingNumber: "M", trackingNumbers: [{ trackingNumber: "1Z9", trackingUrl: "https://ups/1Z9" }] }],
  });
  const at = "2026-12-20T15:00:00.000Z";
  const patch = webhookPatch("OrderShipped", shipped, "submitted", at);
  assert.equal(patch.fulfillment_status, "shipped");
  assert.deepEqual(patch.tracking, [{ number: "1Z9", url: "https://ups/1Z9" }]);
  assert.equal(patch.shipped_at, at);

  const failedView = readRpiOrder({ order: { status: "FAILED" }, validations: [{ message: "Cover is the wrong size" }] });
  const failed = webhookPatch("OrderValidationFailed", failedView, "submitted", at);
  assert.equal(failed.fulfillment_status, "print_failed");
  assert.match(failed.rpi_last_error ?? "", /Cover is the wrong size/);

  assert.equal(webhookPatch("OrderCancelled", failedView, "submitted", at).fulfillment_status, "cancelled");
  assert.equal(webhookPatch("OrderFailed", failedView, "shipped", at).fulfillment_status, undefined);
  assert.equal(webhookPatch("OrderReceived", failedView, "cancelled", at).fulfillment_status, undefined);
  const payment = webhookPatch("PaymentFailure", failedView, "submitted", at);
  assert.equal(payment.fulfillment_status, undefined);
  assert.match(payment.rpi_last_error ?? "", /PaymentFailure/);
  assert.equal(webhookPatch("OrderReceived", failedView, "submitting", at).fulfillment_status, "submitted");
});

test("admin page is for listed emails only", () => {
  assert.equal(isHardcoverAdmin("brian@example.com", {}), false);
  assert.equal(isHardcoverAdmin("Brian@Example.com", { HARDCOVER_ADMIN_EMAILS: "x@y.z, brian@example.com" }), true);
  assert.equal(isHardcoverAdmin(null, { HARDCOVER_ADMIN_EMAILS: "brian@example.com" }), false);
});
