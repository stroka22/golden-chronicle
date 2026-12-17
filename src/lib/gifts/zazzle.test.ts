import assert from "node:assert/strict";
import { test } from "node:test";
import {
  absoluteStorageUrl,
  calendarImageOrder,
  calendarSlots,
  giftOpenPath,
  giftProduct,
  giftProducts,
  isAllowedImageUrl,
  zazzleCreateUrl,
  zazzlePreviewUrl,
} from "./zazzle";

test("six gift products with the store template ids", () => {
  assert.deepEqual(
    giftProducts.map((product) => [product.id, product.templateId, product.slots]),
    [
      ["mug", "256208625565518540", 1],
      ["blanket", "256429862677163321", 1],
      ["canvas", "256635219449615259", 1],
      ["ornament", "256997291094697742", 1],
      ["framed-print", "256917835392799570", 1],
      ["calendar", "256570560543121637", 13],
    ],
  );
  assert.equal(giftProduct("poster"), null);
  assert.equal(giftProduct(null), null);
});

test("create link matches the verified Zazzle format and encodes the image URL", () => {
  const mug = giftProduct("mug")!;
  const image = "https://vkfbdnewvirkkmsdnaia.supabase.co/storage/v1/object/sign/chronicle-photos/a/b.jpg?token=x.y&z=1";
  assert.equal(
    zazzleCreateUrl(mug, [image]),
    "https://www.zazzle.com/api/create/at-238311577277041472?pd=256208625565518540&ed=true&ax=Linkover&tc=goldenchronicle_gifts&t_image1_iid=" +
      encodeURIComponent(image),
  );
  assert.ok(!zazzleCreateUrl(mug, [image]).includes("rf="));
});

test("calendar link puts months in image1-12 and the cover in image13", () => {
  const calendar = giftProduct("calendar")!;
  const photos = ["a", "b", "c"].map((id) => ({ id }));
  const slots = calendarSlots(photos, "b");
  assert.deepEqual(slots.map((photo) => photo.id), ["b", "c", "a", "b", "c", "a", "b", "c", "a", "b", "c", "a", "b"]);
  const urls = calendarImageOrder(slots.map((photo) => photo.id));
  assert.equal(urls.length, 13);
  assert.equal(urls[12], "b");
  assert.equal(urls[0], "c");
  const link = zazzleCreateUrl(calendar, urls.map((id) => "https://www.goldenchronicle.com/" + id + ".jpg"));
  assert.ok(link.includes("t_image13_iid=" + encodeURIComponent("https://www.goldenchronicle.com/b.jpg")));
  assert.ok(link.includes("t_image1_iid=" + encodeURIComponent("https://www.goldenchronicle.com/c.jpg")));
});

test("calendar with one photo repeats it, and an unknown chosen id falls back to the first photo", () => {
  assert.deepEqual(calendarSlots([{ id: "only" }], "only").map((p) => p.id), Array(13).fill("only"));
  assert.equal(calendarSlots([{ id: "x" }, { id: "y" }], "missing")[0]!.id, "x");
  assert.deepEqual(calendarSlots([], "x"), []);
});

test("only https URLs on the allowed image hosts pass", () => {
  assert.ok(isAllowedImageUrl("https://www.goldenchronicle.com/sample/keepsake/01.jpg"));
  assert.ok(isAllowedImageUrl("https://vkfbdnewvirkkmsdnaia.supabase.co/storage/v1/object/sign/chronicle-photos/x.jpg?token=t"));
  assert.ok(!isAllowedImageUrl("https://goldenchronicle.com/x.jpg"));
  assert.ok(!isAllowedImageUrl("http://www.goldenchronicle.com/x.jpg"));
  assert.ok(!isAllowedImageUrl("https://evil.example/www.goldenchronicle.com/x.jpg"));
  assert.ok(!isAllowedImageUrl("https://www.goldenchronicle.com.evil.example/x.jpg"));
  assert.ok(!isAllowedImageUrl("not a url"));
});

test("relative signed URLs become absolute", () => {
  const base = "https://vkfbdnewvirkkmsdnaia.supabase.co";
  assert.equal(absoluteStorageUrl("/object/sign/chronicle-photos/a.jpg?token=t", base), base + "/storage/v1/object/sign/chronicle-photos/a.jpg?token=t");
  assert.equal(absoluteStorageUrl("/storage/v1/object/sign/a.jpg?token=t", base), base + "/storage/v1/object/sign/a.jpg?token=t");
  assert.equal(absoluteStorageUrl(base + "/storage/v1/object/sign/a.jpg", base), base + "/storage/v1/object/sign/a.jpg");
});

test("preview and open paths", () => {
  const mug = giftProduct("mug")!;
  assert.equal(
    zazzlePreviewUrl(mug, ["https://www.goldenchronicle.com/a.jpg"]),
    "https://rlv.zazzle.com/svc/view?pid=256208625565518540&max_dim=512&at=238311577277041472&t_image1_url=https%3A%2F%2Fwww.goldenchronicle.com%2Fa.jpg",
  );
  assert.equal(giftOpenPath("c1", "mug", "p1"), "/api/gifts/c1/open?product=mug&photo=p1");
});
