import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  alertHtml,
  alertText,
  deliverOwnerAlert,
  formatAlert,
  formatAmount,
  webhookPayload,
  type OwnerAlert,
} from "./owner-alerts";

const at = "2026-12-19T23:00:00.000Z";

const chronicle: OwnerAlert = {
  type: "chronicle.created",
  chronicleName: "Leo",
  slug: "leo",
  privacy: "public",
  status: "living",
  ownerEmail: "owner@example.com",
  at,
};
const digital: OwnerAlert = {
  type: "purchase.digital",
  amountCents: 497,
  currency: "usd",
  chronicleName: "Leo",
  slug: "leo",
  buyerEmail: "buyer@example.com",
  sessionId: "cs_test_123",
  at,
};
const gift: OwnerAlert = {
  type: "purchase.gift",
  amountCents: 497,
  currency: "usd",
  giftCode: "GIFT-1234",
  buyerEmail: "buyer@example.com",
  sessionId: "cs_test_gift",
  at,
};
const hardcover: OwnerAlert = {
  type: "purchase.hardcover",
  amountCents: 11800,
  currency: "usd",
  size: "10x10",
  quantity: 2,
  chronicleName: "Leo",
  slug: "leo",
  shipName: "Brian S",
  buyerEmail: "buyer@example.com",
  sessionId: "cs_test_book",
  at,
};

describe("owner alert formatting", () => {
  it("formats amounts as currency", () => {
    assert.equal(formatAmount(497), "$4.97");
    assert.equal(formatAmount(11800), "$118.00");
  });

  it("describes a new Chronicle with its public page", () => {
    const { subject, rows } = formatAlert(chronicle);
    assert.equal(subject, "New Chronicle: Leo");
    assert.deepEqual(rows.find(([label]) => label === "Privacy"), ["Privacy", "Public"]);
    assert.ok(rows.some(([label, value]) => label === "Public page" && value.endsWith("/registry/leo")));
    const secret = formatAlert({ ...chronicle, privacy: "link" });
    assert.ok(!secret.rows.some(([label]) => label === "Public page"));
    assert.deepEqual(secret.rows.find(([label]) => label === "Privacy"), ["Privacy", "Secret link (unlisted)"]);
  });

  it("describes each purchase type", () => {
    assert.equal(formatAlert(digital).subject, "Purchase: Digital Edition $4.97 for Leo");
    assert.equal(formatAlert(gift).subject, "Purchase: Digital Edition gift $4.97");
    assert.ok(alertText(gift).includes("Gift code: GIFT-1234"));
    assert.equal(formatAlert(hardcover).subject, "Order: Hardbound Chronicle $118.00 for Leo");
    const text = alertText(hardcover);
    assert.ok(text.includes("Quantity: 2"));
    assert.ok(text.includes("Ship to: Brian S"));
    assert.ok(text.includes("When: Dec 19, 2026, 6:00 PM ET"));
  });

  it("escapes HTML and includes the event in the webhook payload", () => {
    const html = alertHtml({ ...chronicle, chronicleName: "<Leo> & Co" });
    assert.ok(html.includes("&lt;Leo&gt; &amp; Co"));
    assert.ok(!html.includes("<Leo>"));
    const payload = webhookPayload(digital);
    assert.equal(payload.event, "purchase.digital");
    assert.equal(payload.sessionId, "cs_test_123");
    assert.equal(payload.details.Amount, "$4.97");
  });
});

describe("owner alert delivery", () => {
  const fullEnv = {
    OWNER_ALERT_WEBHOOK_URL: "https://example.test/hook",
    OWNER_ALERT_WEBHOOK_SECRET: "secret",
    RESEND_API_KEY: "re_test",
    OWNER_ALERT_EMAIL: "owner@example.com",
  };

  it("does nothing when settings are missing", async () => {
    let calls = 0;
    const fetchImpl = (async () => {
      calls += 1;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    const result = await deliverOwnerAlert(digital, { env: {}, fetchImpl });
    assert.equal(calls, 0);
    assert.deepEqual(result.map((item) => item.status), ["skipped", "skipped"]);
  });

  it("posts to the webhook with the bearer secret and sends the email through Resend", async () => {
    const calls: { url: string; auth: string | null; body: Record<string, unknown> }[] = [];
    const fetchImpl = (async (url: string | URL | Request, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      calls.push({ url: String(url), auth: headers.get("authorization"), body: JSON.parse(String(init?.body)) });
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    const result = await deliverOwnerAlert(chronicle, { env: fullEnv, fetchImpl });
    assert.deepEqual(result.map((item) => item.status), ["sent", "sent"]);
    const hook = calls.find((call) => call.url === "https://example.test/hook");
    const mail = calls.find((call) => call.url === "https://api.resend.com/emails");
    assert.equal(hook?.auth, "Bearer secret");
    assert.equal(hook?.body.event, "chronicle.created");
    assert.equal(mail?.auth, "Bearer re_test");
    assert.equal(mail?.body.from, "Golden Chronicle <alerts@goldenchronicle.com>");
    assert.deepEqual(mail?.body.to, ["owner@example.com"]);
  });

  it("keeps one channel working when the other fails, and never throws", async () => {
    const fetchImpl = (async (url: string | URL | Request) => {
      if (String(url).includes("resend")) throw new Error("network down");
      return new Response("no", { status: 500 });
    }) as typeof fetch;
    const result = await deliverOwnerAlert(gift, { env: fullEnv, fetchImpl });
    assert.deepEqual(result.map((item) => item.status), ["failed", "failed"]);
    const half = (async (url: string | URL | Request) => {
      if (String(url).includes("resend")) throw new Error("network down");
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    const mixed = await deliverOwnerAlert(gift, { env: fullEnv, fetchImpl: half });
    assert.deepEqual(mixed.map((item) => item.status), ["sent", "failed"]);
  });
});
