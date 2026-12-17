import assert from "node:assert/strict";
import { test } from "node:test";
import {
  absoluteStorageUrl,
  calendarImageOrder,
  calendarSlots,
  giftOpenPath,
  giftCategories,
  giftCategory,
  giftCategoryGroups,
  giftProduct,
  giftProducts,
  isAllowedImageUrl,
  zazzleCreateUrl,
  zazzlePreviewUrl,
  type GiftProduct,
} from "./zazzle";

test("twelve gift products with the store template ids", () => {
  assert.deepEqual(
    giftProducts.map((product) => [product.id, product.templateId, product.slots]),
    [
      ["mug", "256208625565518540", 1],
      ["blanket", "256429862677163321", 1],
      ["canvas", "256635219449615259", 1],
      ["ornament", "256997291094697742", 1],
      ["framed-print", "256917835392799570", 1],
      ["calendar", "256570560543121637", 13],
      ["pillow", "256672757976755804", 1],
      ["phone-case", "256139593977727084", 1],
      ["tote", "256703222363253356", 1],
      ["puzzle", "256735543557221891", 1],
      ["photo-block", "256063082844373623", 1],
      ["bandana", "256054447021731644", 1],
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

test("all 12 products have unique ids and template ids, and build valid Zazzle links", () => {
  const expected: Record<string, string> = {
    mug: "256208625565518540",
    blanket: "256429862677163321",
    canvas: "256635219449615259",
    ornament: "256997291094697742",
    "framed-print": "256917835392799570",
    calendar: "256570560543121637",
    pillow: "256672757976755804",
    "phone-case": "256139593977727084",
    tote: "256703222363253356",
    puzzle: "256735543557221891",
    "photo-block": "256063082844373623",
    bandana: "256054447021731644",
  };
  assert.equal(giftProducts.length, 12);
  assert.deepEqual(Object.fromEntries(giftProducts.map((p) => [p.id, p.templateId])), expected);
  assert.equal(new Set(giftProducts.map((p) => p.templateId)).size, 12);
  const image = "https://www.goldenchronicle.com/api/gifts/i/abc.jpg?x=1&y=2";
  for (const product of giftProducts) {
    assert.equal(giftProduct(product.id), product);
    const images = product.slots === 13 ? Array.from({ length: 13 }, () => image) : [image];
    const link = zazzleCreateUrl(product, images);
    const url = new URL(link);
    assert.equal(url.origin + url.pathname, "https://www.zazzle.com/api/create/at-238311577277041472");
    assert.equal(url.searchParams.get("pd"), product.templateId);
    assert.equal(url.searchParams.get("ed"), "true");
    assert.equal(url.searchParams.get("ax"), "Linkover");
    assert.equal(url.searchParams.get("tc"), "goldenchronicle_gifts");
    assert.equal(url.searchParams.has("rf"), false);
    for (let slot = 1; slot <= product.slots; slot++) assert.equal(url.searchParams.get("t_image" + slot + "_iid"), image);
    assert.equal(url.searchParams.has("t_image" + (product.slots + 1) + "_iid"), false);
    if (product.id !== "calendar") assert.equal(product.slots, 1);
    const preview = new URL(zazzlePreviewUrl(product, images));
    assert.equal(preview.searchParams.get("pid"), product.templateId);
  }
});

test("every gift product sits in a known category, and grouping follows the category order", () => {
  const known = new Set<string>(giftCategories.map((category) => category.id));
  for (const product of giftProducts) {
    assert.ok(known.has(product.category), product.id + " has an unknown category: " + product.category);
    assert.match(product.id, /^[a-z0-9-]+$/, product.id + " is not URL-safe");
  }
  assert.equal(new Set(giftProducts.map((product) => product.id)).size, giftProducts.length);
  assert.equal(new Set(giftProducts.map((product) => product.templateId)).size, giftProducts.length);
  const groups = giftCategoryGroups();
  const order = giftCategories.map((category) => category.id as string);
  const positions = groups.map((group) => order.indexOf(group.id));
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  assert.equal(
    groups.reduce((sum, group) => sum + group.products.length, 0),
    giftProducts.length,
  );
  for (const group of groups) assert.ok(group.products.length > 0);
  assert.equal(giftCategory("home"), "home");
  assert.equal(giftCategory("nope"), null);
  assert.equal(giftCategory(null), null);
});

test("the current products are categorized", () => {
  const byCategory = Object.fromEntries(giftCategoryGroups().map((group) => [group.id, group.products.map((product) => product.id)]));
  const expected: Record<string, string[]> = {
    drinkware: ["mug"],
    "wall-art": ["canvas", "framed-print"],
    home: ["blanket", "pillow"],
    pet: ["bandana"],
    "accessories-tech": ["phone-case", "tote"],
    "calendars-keepsakes": ["ornament", "calendar", "puzzle", "photo-block"],
  };
  for (const [category, ids] of Object.entries(expected)) {
    for (const id of ids) assert.ok(byCategory[category]?.includes(id), id + " should be in " + category);
  }
});

test("empty categories are left out, and new products join their category by data alone", () => {
  const extra: GiftProduct[] = [
    { id: "x-tumbler", name: "Tumbler", note: "", templateId: "1", slots: 1, category: "drinkware" },
  ];
  const groups = giftCategoryGroups(extra);
  assert.deepEqual(groups.map((group) => group.id), ["drinkware"]);
  assert.equal(giftCategory("pet", extra), null);
  const mugPlus = giftCategoryGroups([...giftProducts, ...extra]).find((group) => group.id === "drinkware");
  assert.deepEqual(mugPlus?.products.map((product) => product.id), ["mug", "x-tumbler"]);
});
