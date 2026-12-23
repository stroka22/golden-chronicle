import assert from "node:assert/strict";
import { test } from "node:test";
import { decideAdminAccess, isAdminEmail, parseAdminEmails } from "./admin-auth";
import {
  buildAdminClients,
  clientsCsv,
  clientsCsvFilename,
  csvCell,
  filterAdminChronicles,
  summarizeAdminClients,
  type AdminSourceRows,
} from "./admin-clients";

test("admin emails parse a comma-separated list, trimmed and lowercased", () => {
  assert.deepEqual(parseAdminEmails(" Brian@Example.com, other@example.com "), ["brian@example.com", "other@example.com"]);
  assert.deepEqual(parseAdminEmails(undefined), []);
  assert.deepEqual(parseAdminEmails(""), []);
  assert.deepEqual(parseAdminEmails("not-an-email"), []);
});

test("admin email matching is case-insensitive and denies everyone when unset", () => {
  assert.equal(isAdminEmail("BRIAN@example.com", "brian@example.com"), true);
  assert.equal(isAdminEmail(" brian@example.com ", "x@example.com,brian@example.com"), true);
  assert.equal(isAdminEmail("someone@example.com", "brian@example.com"), false);
  assert.equal(isAdminEmail("brian@example.com", undefined), false);
  assert.equal(isAdminEmail(null, "brian@example.com"), false);
  assert.equal(isAdminEmail("", "brian@example.com"), false);
  assert.equal(isAdminEmail("brian@example.com.evil", "brian@example.com"), false);
});

test("admin gate: signed out, forbidden, admin", () => {
  assert.equal(decideAdminAccess(null, "brian@example.com").kind, "signed-out");
  assert.equal(decideAdminAccess({ email: "reader@example.com" }, "brian@example.com").kind, "forbidden");
  assert.equal(decideAdminAccess({ email: null }, "brian@example.com").kind, "forbidden");
  assert.equal(decideAdminAccess({ email: "Brian@example.com" }, "brian@example.com").kind, "admin");
  assert.equal(decideAdminAccess({ email: "brian@example.com" }, undefined).kind, "forbidden");
});

test("CSV cells are quoted when needed", () => {
  assert.equal(csvCell("Leo"), "Leo");
  assert.equal(csvCell("Land O Lakes, Florida"), '"Land O Lakes, Florida"');
  assert.equal(csvCell('He said "hi"'), '"He said ""hi"""');
  assert.equal(csvCell("two\nlines"), '"two\nlines"');
  assert.equal(csvCell(" padded"), '" padded"');
  assert.equal(csvCell(null), "");
  assert.equal(csvCell(42), "42");
});

test("CSV formula injection is neutralized", () => {
  assert.equal(csvCell("=HYPERLINK(\"http://x\")"), '"\'=HYPERLINK(""http://x"")"');
  assert.equal(csvCell("+1 555"), "'+1 555");
  assert.equal(csvCell("-2+3"), "'-2+3");
  assert.equal(csvCell("@SUM(A1)"), "'@SUM(A1)");
  assert.equal(csvCell("  =1+1"), "'  =1+1");
  assert.equal(csvCell("\t=1"), "'\t=1");
  // Numbers are never treated as formulas.
  assert.equal(csvCell(-5), "-5");
});

const source: AdminSourceRows = {
  chronicles: [
    { id: "c1", owner_id: "u1", name: "Leo", slug: "leo", status: "living", date_kind: "birth", birth_date: "2022-12-21", passing_date: null, location: "Land O Lakes, Florida", privacy: "public", created_at: "2026-12-16T14:45:59Z", updated_at: "2026-12-19T15:41:59Z" },
    { id: "c2", owner_id: "u2", name: "=Daisy", slug: "daisy", status: "in_loving_memory", date_kind: "adoption", birth_date: "2015-03-02", passing_date: "2026-01-01", location: null, privacy: "link", created_at: "2026-12-18T02:00:00Z", updated_at: "2026-12-18T02:00:00Z" },
    { id: "c3", owner_id: "u2", name: "Scout", slug: "scout", status: "living", date_kind: "birth", birth_date: null, passing_date: null, location: "Tampa", privacy: "private", created_at: "2026-12-17T12:00:00Z", updated_at: "2026-12-17T12:00:00Z" },
  ],
  profiles: [
    { id: "u1", display_name: "Brian", created_at: "2026-12-16T13:20:26Z" },
    { id: "u2", display_name: null, created_at: "2026-12-17T00:00:00Z" },
  ],
  users: [
    { id: "u1", email: "brian@example.com", createdAt: "2026-12-16T13:20:26Z" },
    { id: "u2", email: "owner2@example.com", createdAt: "2026-12-17T00:00:00Z" },
  ],
  chroniclePhotos: [{ chronicle_id: "c1" }, { chronicle_id: "c1" }, { chronicle_id: "c3" }],
  media: [
    { chronicle_id: "c1", kind: "video" },
    { chronicle_id: "c1", kind: "video" },
    { chronicle_id: "c1", kind: "photo" },
  ],
  digitalPurchases: [
    { id: "d1", chronicle_id: "c1", user_id: "u1", product: "digital_edition", status: "paid", amount_cents: 497, currency: "usd", stripe_checkout_session_id: "cs_test_a", paid_at: "2026-12-18T10:00:00Z", created_at: "2026-12-18T10:00:00Z" },
    { id: "d2", chronicle_id: "c3", user_id: "u2", product: "digital_edition", status: "refunded", amount_cents: 497, currency: "usd", stripe_checkout_session_id: "cs_test_b", paid_at: "2026-12-18T11:00:00Z", created_at: "2026-12-18T11:00:00Z" },
  ],
  digitalGifts: [
    { id: "g1", buyer_user_id: null, buyer_email: "gift@example.com", product: "digital_edition", amount_cents: 497, currency: "usd", stripe_checkout_session_id: "cs_test_c", paid_at: "2026-12-18T12:00:00Z", redeemed_chronicle_id: "c2", redeemed_at: "2026-12-18T13:00:00Z", created_at: "2026-12-18T12:00:00Z" },
    { id: "g2", buyer_user_id: null, buyer_email: "unpaid@example.com", product: "digital_edition", amount_cents: 497, currency: "usd", stripe_checkout_session_id: "cs_test_d", paid_at: null, redeemed_chronicle_id: null, redeemed_at: null, created_at: "2026-12-18T12:30:00Z" },
  ],
  hardcoverOrders: [
    { id: "h1", chronicle_id: "c1", user_id: "u1", size: "10x10", page_count: 44, quantity: 2, total_cents: 14200, currency: "usd", status: "paid", fulfillment_status: "awaiting_print_partner", ship_name: "Brian S", email: "ship@example.com", stripe_checkout_session_id: "cs_test_e", paid_at: "2026-12-19T01:00:00Z", created_at: "2026-12-19T01:00:00Z" },
  ],
};

test("directory rows join owners, counts and purchases", () => {
  const data = buildAdminClients(source);
  assert.deepEqual(data.chronicles.map((c) => c.id), ["c2", "c3", "c1"]);
  const leo = data.chronicles.find((c) => c.id === "c1")!;
  assert.equal(leo.ownerEmail, "brian@example.com");
  assert.equal(leo.ownerName, "Brian");
  assert.equal(leo.photos, 3);
  assert.equal(leo.films, 2);
  assert.equal(leo.digitalPurchased, 1);
  assert.equal(leo.hardcoverOrders, 1);
  assert.equal(leo.spentCents, 497 + 14200);
  const daisy = data.chronicles.find((c) => c.id === "c2")!;
  assert.equal(daisy.ownerEmail, "owner2@example.com");
  assert.equal(daisy.giftsRedeemed, 1);
  const scout = data.chronicles.find((c) => c.id === "c3")!;
  assert.equal(scout.digitalPurchased, 0, "refunded purchases do not count as bought");
});

test("purchases list paid gifts only, newest first, with buyer emails", () => {
  const data = buildAdminClients(source);
  assert.equal(data.purchases.length, 4);
  assert.deepEqual(data.purchases.map((p) => p.id), ["h1", "g1", "d2", "d1"]);
  assert.equal(data.purchases.find((p) => p.id === "g1")!.buyerEmail, "gift@example.com");
  assert.equal(data.purchases.find((p) => p.id === "h1")!.buyerEmail, "ship@example.com");
  assert.equal(data.purchases.find((p) => p.id === "d1")!.buyerEmail, "brian@example.com");
});

test("summary stats", () => {
  const { summary } = buildAdminClients(source);
  assert.deepEqual(summary, {
    totalChronicles: 3,
    publicChronicles: 1,
    unlistedChronicles: 1,
    privateChronicles: 1,
    uniqueOwners: 2,
    digitalSold: 1,
    giftsSold: 1,
    hardcoverOrders: 1,
    revenueCents: 497 + 497 + 14200,
  });
  assert.deepEqual(summarizeAdminClients([], []), {
    totalChronicles: 0, publicChronicles: 0, unlistedChronicles: 0, privateChronicles: 0, uniqueOwners: 0,
    digitalSold: 0, giftsSold: 0, hardcoverOrders: 0, revenueCents: 0,
  });
});

test("search and filter pills", () => {
  const { chronicles } = buildAdminClients(source);
  assert.equal(filterAdminChronicles(chronicles, "", "all").length, 3);
  assert.deepEqual(filterAdminChronicles(chronicles, "", "public").map((c) => c.id), ["c1"]);
  assert.deepEqual(filterAdminChronicles(chronicles, "", "unlisted").map((c) => c.id), ["c2"]);
  assert.deepEqual(filterAdminChronicles(chronicles, "", "private").map((c) => c.id), ["c3"]);
  assert.deepEqual(filterAdminChronicles(chronicles, "", "purchased").map((c) => c.id), ["c2", "c1"]);
  assert.deepEqual(filterAdminChronicles(chronicles, "florida", "all").map((c) => c.id), ["c1"]);
  assert.deepEqual(filterAdminChronicles(chronicles, "OWNER2", "all").map((c) => c.id), ["c2", "c3"]);
  assert.deepEqual(filterAdminChronicles(chronicles, "brian leo", "all").map((c) => c.id), ["c1"]);
  assert.equal(filterAdminChronicles(chronicles, "nobody", "all").length, 0);
});

test("clients CSV has a header, BOM, and safe values", () => {
  const { chronicles } = buildAdminClients(source);
  const csv = clientsCsv(chronicles);
  const lines = csv.replace(/^\uFEFF/, "").trim().split("\r\n");
  assert.ok(csv.startsWith("\uFEFF"));
  assert.equal(lines.length, 4);
  assert.ok(lines[0]!.startsWith("Chronicle ID,Created At,Golden Name,URL / Slug"));
  assert.ok(lines[1]!.includes("'=Daisy"));
  assert.ok(lines[3]!.includes('"Land O Lakes, Florida"'));
  assert.ok(lines[3]!.includes("https://www.goldenchronicle.com/registry/leo"));
  assert.equal(clientsCsvFilename(new Date("2026-12-20T02:00:00Z")), "golden-chronicle-clients-2026-12-19.csv");
});
