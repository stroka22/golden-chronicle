import assert from "node:assert/strict";
import { test } from "node:test";
import { giftImageUrl, openGiftImage, sealGiftImage } from "./image-token";
import { calendarImageOrder, calendarSlots, giftProduct, zazzleCreateUrl } from "./zazzle";

process.env.SUPABASE_SERVICE_ROLE_KEY = "test-only-key-not-a-real-secret";

const ref = {
  bucket: "chronicle-photos",
  path: "11111111-1111-4111-8111-111111111111/22222222-2222-4222-8222-222222222222/33333333-3333-4333-8333-333333333333.jpg",
};

test("a sealed photograph opens again within the hour", () => {
  const token = sealGiftImage(ref, 1_000_000)!;
  assert.ok(token);
  assert.deepEqual(openGiftImage(token, 1_000_000 + 60), ref);
  assert.equal(openGiftImage(token, 1_000_000 + 3601), null);
});

test("an altered or foreign token is rejected", () => {
  const token = sealGiftImage(ref, 1_000_000)!;
  const altered = token.slice(0, 30) + (token[30] === "A" ? "B" : "A") + token.slice(31);
  assert.equal(openGiftImage(altered, 1_000_000), null);
  assert.equal(openGiftImage("not-a-token", 1_000_000), null);
  const saved = process.env.SUPABASE_SERVICE_ROLE_KEY;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "another-key";
  assert.equal(openGiftImage(token, 1_000_000), null);
  process.env.SUPABASE_SERVICE_ROLE_KEY = saved;
});

test("short links keep a 13-photo calendar link well under Zazzle's length limit", () => {
  const calendar = giftProduct("calendar")!;
  const photos = Array.from({ length: 13 }, (_, i) => ({ id: String(i) }));
  const urls = calendarImageOrder(calendarSlots(photos, "0").map(() => giftImageUrl(sealGiftImage(ref)!)));
  const link = zazzleCreateUrl(calendar, urls);
  assert.ok(giftImageUrl("x").startsWith("https://www.goldenchronicle.com/api/gifts/i/"));
  assert.ok(link.length < 6000, "length " + link.length);
});
