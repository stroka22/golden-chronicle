import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { checkoutReadiness, verifiedPurchase, verifyStripeSignature } from "./checkout";
import { planEdition } from "./edition-plan";
import { fileSlug, posterPhotos, suggestedWallpapers } from "./picks";
import { digitalEdition, formatPrice } from "./products";
import { buildTimeline, monthsBetween, selectEditionPhotos, stageFor, yearsLine, type TimelineSource } from "./stages";

function photo(id: string, takenOn: string | null, extra: Partial<TimelineSource["photos"][number]> = {}) {
  return { id, takenOn, caption: null, milestone: null, isCover: false, position: 0, width: 1000, height: 1500, ...extra };
}

const base: TimelineSource = {
  name: "Barley",
  dateKind: "birth",
  birthDate: "2016-06-12",
  passingDate: null,
  status: "living",
  photos: [
    photo("a", "2016-08-14", { milestone: "gotcha_day", isCover: true }),
    photo("b", "2016-09-01"),
    photo("c", "2018-01-01"),
    photo("d", "2025-01-01", { caption: "Slow mornings." }),
    photo("e", null),
  ],
  events: [{ id: "1", title: "Came home", body: null, eventDate: "2016-08-14" }],
};

test("price is the stated $4.97", () => {
  assert.equal(digitalEdition.priceCents, 497);
  assert.equal(formatPrice(digitalEdition.priceCents), "$4.97");
});

test("life stages follow age in months", () => {
  assert.equal(monthsBetween("2016-06-12", "2017-06-11"), 11);
  assert.equal(monthsBetween("2016-06-12", "2017-06-12"), 12);
  assert.equal(stageFor("2016-06-12", "2016-12-01").id, "puppyhood");
  assert.equal(stageFor("2016-06-12", "2018-01-01").id, "young");
  assert.equal(stageFor("2016-06-12", "2020-01-01").id, "prime");
  assert.equal(stageFor("2016-06-12", "2025-01-01").id, "senior");
});

test("timeline groups by stage, keeps events, and puts undated photos last", () => {
  const { chapters, photoCount, leftOut } = buildTimeline(base, 60);
  assert.deepEqual(chapters.map((chapter) => chapter.id), ["puppyhood", "young", "senior", "undated"]);
  assert.equal(photoCount, 5);
  assert.equal(leftOut, 0);
  const first = chapters[0]?.entries[0];
  assert.equal(first?.kind, "event");
});

test("timeline groups by year when the date is an adoption day", () => {
  const { chapters } = buildTimeline({ ...base, dateKind: "adoption" }, 60);
  assert.deepEqual(chapters.map((chapter) => chapter.title), ["2016", "2018", "2025", "Other moments"]);
});

test("edition photo cap keeps the cover and milestones", () => {
  const many = Array.from({ length: 100 }, (_, index) => photo("p" + index, "2020-01-01", { position: index, milestone: index === 77 ? "adventure" : null, isCover: index === 3 }));
  const chosen = selectEditionPhotos(many, 10);
  assert.equal(chosen.length, 10);
  assert.ok(chosen.some((item) => item.id === "p77"));
  assert.ok(chosen.some((item) => item.id === "p3"));
});

test("plan: cover, contents with right page numbers, closing", () => {
  const { chapters } = buildTimeline(base, 60);
  const pages = planEdition({ chapters, dedication: "For Barley.", format: "print" });
  assert.equal(pages[0]?.kind, "cover");
  assert.equal(pages[1]?.kind, "dedication");
  assert.equal(pages.at(-1)?.kind, "closing");
  const contents = pages[2];
  assert.equal(contents?.kind, "contents");
  if (contents?.kind !== "contents") return;
  for (const item of contents.items) {
    const page = pages[item.page - 1];
    assert.equal(page?.kind, "chapter");
    if (page?.kind === "chapter") assert.equal(page.title, item.title);
  }
});

test("plan: a chapter's events sit on its opening page", () => {
  const { chapters } = buildTimeline(base, 60);
  const pages = planEdition({ chapters, dedication: null, format: "print" });
  const opener = pages.find((page) => page.kind === "chapter");
  assert.equal(opener?.kind === "chapter" ? opener.moments.length : -1, 1);
  assert.equal(pages.filter((page) => page.kind === "moments").length, 0);
});

test("plan: plain photos pair in print but stand alone on phones", () => {
  const source = { ...base, photos: [photo("x", "2016-07-01"), photo("y", "2016-07-02")], events: [] };
  const { chapters } = buildTimeline(source, 60);
  const print = planEdition({ chapters, dedication: null, format: "print" });
  const phone = planEdition({ chapters, dedication: null, format: "phone" });
  assert.equal(print.filter((page) => page.kind === "pair").length, 1);
  assert.equal(phone.filter((page) => page.kind === "feature").length, 2);
});

test("poster: hero is the main photo and milestones lead the tiles", () => {
  const photos = [photo("h", "2019-01-01", { isCover: true }), photo("m", "2018-01-01", { milestone: "graduation" }), ...Array.from({ length: 20 }, (_, i) => photo("r" + i, "2020-01-" + String(i + 1).padStart(2, "0")))];
  const picks = posterPhotos(photos, 8);
  assert.equal(picks.hero?.id, "h");
  assert.equal(picks.tiles.length, 8);
  assert.equal(picks.tiles[0]?.photo.id, "m");
  assert.equal(picks.tiles[0]?.label, "Graduation");
});

test("wallpapers suggest the cover first", () => {
  const list = suggestedWallpapers(base.photos.map((item) => ({ ...item, width: 1000, height: 1500 })), 3);
  assert.equal(list[0]?.id, "a");
  assert.equal(list.length, 3);
  assert.equal(fileSlug("Leo the Golden!"), "leo-the-golden");
  assert.equal(yearsLine({ birthDate: "2016-06-12", passingDate: "2026-03-01", status: "in_loving_memory" }), "2016 – 2026");
});

test("checkout is not ready without every setting", () => {
  const none = checkoutReadiness({});
  assert.equal(none.ready, false);
  const bad = checkoutReadiness({ STRIPE_SECRET_KEY: "x", STRIPE_DIGITAL_EDITION_PRICE_ID: "nope", STRIPE_WEBHOOK_SECRET: "x", SUPABASE_SERVICE_ROLE_KEY: "x" });
  assert.equal(bad.ready, false);
  assert.equal(checkoutReadiness({ STRIPE_SECRET_KEY: "x", STRIPE_DIGITAL_EDITION_PRICE_ID: "price_123", STRIPE_WEBHOOK_SECRET: "x", SUPABASE_SERVICE_ROLE_KEY: "x" }).ready, true);
});

test("only a paid $4.97 session for the right Chronicle counts", () => {
  const session = {
    id: "cs_test_abc",
    payment_status: "paid",
    amount_total: 497,
    currency: "usd",
    client_reference_id: "chron-1",
    payment_intent: "pi_1",
    metadata: { product: "digital_edition", chronicle_id: "chron-1", user_id: "user-1" },
  };
  assert.equal(verifiedPurchase(session)?.chronicleId, "chron-1");
  assert.equal(verifiedPurchase({ ...session, payment_status: "unpaid" }), null);
  assert.equal(verifiedPurchase({ ...session, amount_total: 100 }), null);
  assert.equal(verifiedPurchase({ ...session, client_reference_id: "other" }), null);
  assert.equal(verifiedPurchase(session, { userId: "someone-else" }), null);
});

test("Stripe signatures are checked with the secret and a time window", () => {
  const secret = "whsec_test";
  const payload = JSON.stringify({ type: "checkout.session.completed" });
  const t = 1_800_000_000;
  const sig = createHmac("sha256", secret).update(t + "." + payload).digest("hex");
  assert.equal(verifyStripeSignature(payload, "t=" + t + ",v1=" + sig, secret, t), true);
  assert.equal(verifyStripeSignature(payload + " ", "t=" + t + ",v1=" + sig, secret, t), false);
  assert.equal(verifyStripeSignature(payload, "t=" + t + ",v1=" + sig, secret, t + 3600), false);
  assert.equal(verifyStripeSignature(payload, null, secret, t), false);
});
