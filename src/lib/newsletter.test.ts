import assert from "node:assert/strict";
import { test } from "node:test";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  cleanGoldenName,
  cleanSourcePath,
  createRateLimiter,
  decideSubscribe,
  honeypotTripped,
  isUnsubscribeToken,
  newUnsubscribeToken,
  normalizeSubscriberEmail,
  sendWelcomeEmail,
  subscribeEmail,
  unsubscribeByToken,
  welcomeEmail,
} from "./newsletter";
import { subscribersCsv } from "./admin-subscribers";

test("subscriber email is trimmed, lowercased and validated", () => {
  assert.equal(normalizeSubscriberEmail("  Brian@Example.COM "), "brian@example.com");
  assert.equal(normalizeSubscriberEmail("not-an-email"), null);
  assert.equal(normalizeSubscriberEmail("a@b"), null);
  assert.equal(normalizeSubscriberEmail("a b@example.com"), null);
  assert.equal(normalizeSubscriberEmail("a..b@example.com"), null);
  assert.equal(normalizeSubscriberEmail(42), null);
  assert.equal(normalizeSubscriberEmail("x".repeat(320) + "@example.com"), null);
});

test("optional fields are cleaned", () => {
  assert.equal(cleanGoldenName("  Leo   "), "Leo");
  assert.equal(cleanGoldenName("   "), null);
  assert.equal(cleanGoldenName(undefined), null);
  assert.equal(cleanGoldenName("x".repeat(100))!.length, 80);
  assert.equal(cleanSourcePath("/library/ear-infections"), "/library/ear-infections");
  assert.equal(cleanSourcePath("https://evil.example"), null);
  assert.equal(cleanSourcePath("//evil.example"), null);
});

test("honeypot catches filled hidden fields only", () => {
  assert.equal(honeypotTripped(""), false);
  assert.equal(honeypotTripped(undefined), false);
  assert.equal(honeypotTripped(null), false);
  assert.equal(honeypotTripped("http://spam.example"), true);
});

test("duplicate handling: new, already active, resubscribe", () => {
  assert.deepEqual(decideSubscribe(null, null), { action: "insert" });
  assert.deepEqual(decideSubscribe({ id: "1", status: "active", golden_name: null }, null), { action: "already", updateGoldenName: false });
  assert.deepEqual(decideSubscribe({ id: "1", status: "active", golden_name: null }, "Leo"), { action: "already", updateGoldenName: true });
  assert.deepEqual(decideSubscribe({ id: "1", status: "active", golden_name: "Leo" }, "Max"), { action: "already", updateGoldenName: false });
  assert.deepEqual(decideSubscribe({ id: "1", status: "unsubscribed", golden_name: "Leo" }, null), { action: "resubscribe" });
});

test("unsubscribe tokens are 48 hex characters", () => {
  const token = newUnsubscribeToken();
  assert.equal(isUnsubscribeToken(token), true);
  assert.notEqual(newUnsubscribeToken(), token);
  assert.equal(isUnsubscribeToken("abc"), false);
  assert.equal(isUnsubscribeToken(token.toUpperCase()), false);
  assert.equal(isUnsubscribeToken(token + "' or 1=1"), false);
  assert.equal(isUnsubscribeToken(undefined), false);
});

/** Tiny in-memory stand-in for the email_subscribers table. */
function fakeAdmin(rows: Record<string, unknown>[] = []) {
  const calls: string[] = [];
  const client = {
    from(table: string) {
      assert.equal(table, "email_subscribers");
      let filter: [string, unknown] | null = null;
      let pendingUpdate: Record<string, unknown> | null = null;
      const matches = () => rows.filter((r) => !filter || r[filter[0]] === filter[1]);
      const builder: Record<string, unknown> = {
        select() { return builder; },
        eq(col: string, value: unknown) {
          filter = [col, value];
          if (pendingUpdate) {
            calls.push("update");
            for (const r of matches()) Object.assign(r, pendingUpdate);
            return Promise.resolve({ error: null });
          }
          return builder;
        },
        async maybeSingle() { return { data: matches()[0] ?? null, error: null }; },
        async insert(row: Record<string, unknown>) {
          calls.push("insert");
          if (rows.some((r) => r.email === row.email)) return { error: { code: "23505" } };
          rows.push({ id: String(rows.length + 1), ...row });
          return { error: null };
        },
        update(values: Record<string, unknown>) { pendingUpdate = values; return builder; },
      };
      return builder;
    },
  };
  return { client: client as unknown as SupabaseClient, rows, calls };
}

test("new sign-up is stored and gets the welcome email", async () => {
  const db = fakeAdmin();
  const sent: string[] = [];
  const result = await subscribeEmail(
    { email: "New@Example.com", goldenName: "Leo", sourcePath: "/", website: "" },
    { admin: db.client, sendWelcome: async (to) => { sent.push(to.email); return true; } },
  );
  assert.deepEqual(result, { ok: true, state: "subscribed" });
  assert.equal(db.rows.length, 1);
  assert.equal(db.rows[0]!.email, "new@example.com");
  assert.equal(db.rows[0]!.golden_name, "Leo");
  assert.equal(isUnsubscribeToken(db.rows[0]!.unsubscribe_token), true);
  assert.deepEqual(sent, ["new@example.com"]);
});

test("duplicate active sign-up does not insert or resend", async () => {
  const db = fakeAdmin([{ id: "1", email: "dup@example.com", status: "active", golden_name: null, unsubscribe_token: "a".repeat(48) }]);
  let sends = 0;
  const result = await subscribeEmail({ email: "dup@example.com" }, { admin: db.client, sendWelcome: async () => { sends++; return true; } });
  assert.deepEqual(result, { ok: true, state: "already" });
  assert.equal(db.rows.length, 1);
  assert.equal(sends, 0);
  assert.equal(db.calls.includes("insert"), false);
});

test("previously unsubscribed email is reactivated with a new token", async () => {
  const old = "b".repeat(48);
  const db = fakeAdmin([{ id: "1", email: "back@example.com", status: "unsubscribed", golden_name: null, unsubscribe_token: old }]);
  const result = await subscribeEmail({ email: "back@example.com" }, { admin: db.client });
  assert.deepEqual(result, { ok: true, state: "resubscribed" });
  assert.equal(db.rows[0]!.status, "active");
  assert.notEqual(db.rows[0]!.unsubscribe_token, old);
});

test("honeypot sign-ups are ignored without touching the database", async () => {
  const db = fakeAdmin();
  const result = await subscribeEmail({ email: "bot@example.com", website: "spam" }, { admin: db.client });
  assert.deepEqual(result, { ok: true, state: "ignored" });
  assert.equal(db.rows.length, 0);
});

test("invalid email is rejected and missing database returns 503", async () => {
  const db = fakeAdmin();
  const bad = await subscribeEmail({ email: "nope" }, { admin: db.client });
  assert.equal(bad.ok, false);
  assert.equal(!bad.ok && bad.status, 400);
  const down = await subscribeEmail({ email: "ok@example.com" }, { admin: null });
  assert.equal(!down.ok && down.status, 503);
});

test("unsubscribe by token", async () => {
  const token = "c".repeat(48);
  const db = fakeAdmin([{ id: "1", email: "x@example.com", status: "active", unsubscribe_token: token }]);
  assert.equal(await unsubscribeByToken("bad", db.client), "invalid");
  assert.equal(await unsubscribeByToken("d".repeat(48), db.client), "invalid");
  assert.equal(await unsubscribeByToken(token, null), "unavailable");
  assert.equal(await unsubscribeByToken(token, db.client), "unsubscribed");
  assert.equal(db.rows[0]!.status, "unsubscribed");
  assert.equal(await unsubscribeByToken(token, db.client), "already");
});

test("rate limiter allows a burst then blocks until the window passes", () => {
  const allow = createRateLimiter(3, 1000);
  assert.equal(allow("ip", 0), true);
  assert.equal(allow("ip", 1), true);
  assert.equal(allow("ip", 2), true);
  assert.equal(allow("ip", 3), false);
  assert.equal(allow("other", 3), true);
  assert.equal(allow("ip", 1500), true);
});

test("welcome email includes the checklist, site link and unsubscribe link", async () => {
  const token = "e".repeat(48);
  const mail = welcomeEmail({ goldenName: "Leo <3", token, base: "https://www.goldenchronicle.com" });
  assert.match(mail.subject, /Golden Care Checklist/);
  assert.ok(mail.text.includes("Golden Care Checklist"));
  assert.ok(mail.html.includes("Leo &lt;3"));
  assert.equal(mail.unsubscribeUrl, "https://www.goldenchronicle.com/unsubscribe?token=" + token);
  assert.ok(mail.html.includes("https://www.goldenchronicle.com/unsubscribe?token=" + token));

  const skipped = await sendWelcomeEmail({ email: "a@example.com", goldenName: null, token }, { env: {} });
  assert.equal(skipped, false, "no RESEND_API_KEY means skip");

  let body: Record<string, unknown> = {};
  const ok = await sendWelcomeEmail(
    { email: "a@example.com", goldenName: null, token },
    {
      env: { RESEND_API_KEY: "re_test" },
      fetchImpl: (async (_url: string, init: RequestInit) => {
        body = JSON.parse(String(init.body));
        return new Response("{}", { status: 200 });
      }) as unknown as typeof fetch,
    },
  );
  assert.equal(ok, true);
  assert.equal(body.from, "Golden Chronicle <alerts@goldenchronicle.com>");
  assert.deepEqual(body.to, ["a@example.com"]);
  assert.match(String((body.headers as Record<string, string>)["List-Unsubscribe"]), /\/api\/newsletter\/unsubscribe\?token=/);
});

test("subscribers CSV escapes values", () => {
  const csv = subscribersCsv([
    { id: "1", email: "a@example.com", goldenName: "=Leo", sourcePath: "/", status: "active", subscribedAt: "2026-12-21T12:00:00Z", unsubscribedAt: null, welcomeSentAt: null },
  ]);
  assert.ok(csv.includes("'=Leo"));
  assert.ok(csv.includes("a@example.com"));
});
