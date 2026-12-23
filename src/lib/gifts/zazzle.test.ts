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
  giftSlotPhotos,
  giftProducts,
  visibleGiftProducts,
  isAllowedImageUrl,
  zazzleCreateUrl,
  zazzlePreviewUrl,
  type GiftProduct,
} from "./zazzle";

test("thirty-six gift products with the store template ids and slot counts", () => {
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
      ["travel-mug", "256411905237145757", 1],
      ["color-morph-mug", "256454838993198265", 1],
      ["water-bottle", "256140086578583266", 1],
      ["poster", "256235637854268411", 1],
      ["metal-print", "256390282294939629", 1],
      ["wood-wall-art", "256367932591591444", 1],
      ["doormat", "256924102943704672", 1],
      ["beach-towel", "256426275968709513", 1],
      ["coasters", "256209905719536572", 4],
      ["pet-bed", "256741344802476063", 1],
      ["pet-bowl", "256801656854194071", 1],
      ["pet-id-tag", "256071745012781073", 2],
      ["t-shirt", "256222197437974021", 1],
      ["hoodie", "256310607167434469", 1],
      ["trucker-hat", "256594068168760306", 1],
      ["crew-socks", "256482296430453718", 4],
      ["mouse-pad", "256608244809603528", 1],
      ["wireless-charger", "256072447702272271", 1],
      ["spiral-notebook", "256013367211293578", 1],
      ["acrylic-keychain", "256159342433910700", 1],
      ["photo-magnet", "256981503316677800", 1],
      ["sticker-sheet", "256798103763582495", 1],
      ["sherpa-blanket", "256638002219979209", 1],
      ["tapestry", "256094258518312008", 1],
    ],
  );
  assert.equal(giftProduct("not-a-gift"), null);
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

test("all 36 products have unique ids and template ids, and build valid Zazzle links", () => {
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
    "travel-mug": "256411905237145757",
    "color-morph-mug": "256454838993198265",
    "water-bottle": "256140086578583266",
    poster: "256235637854268411",
    "metal-print": "256390282294939629",
    "wood-wall-art": "256367932591591444",
    doormat: "256924102943704672",
    "beach-towel": "256426275968709513",
    coasters: "256209905719536572",
    "pet-bed": "256741344802476063",
    "pet-bowl": "256801656854194071",
    "pet-id-tag": "256071745012781073",
    "t-shirt": "256222197437974021",
    hoodie: "256310607167434469",
    "trucker-hat": "256594068168760306",
    "crew-socks": "256482296430453718",
    "mouse-pad": "256608244809603528",
    "wireless-charger": "256072447702272271",
    "spiral-notebook": "256013367211293578",
    "acrylic-keychain": "256159342433910700",
    "photo-magnet": "256981503316677800",
    "sticker-sheet": "256798103763582495",
    "sherpa-blanket": "256638002219979209",
    tapestry: "256094258518312008",
  };
  assert.equal(giftProducts.length, 36);
  assert.deepEqual(Object.fromEntries(giftProducts.map((p) => [p.id, p.templateId])), expected);
  assert.equal(new Set(giftProducts.map((p) => p.templateId)).size, 36);
  const image = "https://www.goldenchronicle.com/api/gifts/i/abc.jpg?x=1&y=2";
  for (const product of giftProducts) {
    assert.equal(giftProduct(product.id), product);
    const images = Array.from({ length: product.slots }, () => image);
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
    assert.ok([1, 2, 4, 13].includes(product.slots));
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
    visibleGiftProducts.length,
  );
  for (const group of groups) assert.ok(group.products.length > 0);
  assert.equal(giftCategory("home"), "home");
  assert.equal(giftCategory("nope"), null);
  assert.equal(giftCategory(null), null);
});

test("the current products are categorized", () => {
  const byCategory = Object.fromEntries(giftCategoryGroups().map((group) => [group.id, group.products.map((product) => product.id)]));
  const expected: Record<string, string[]> = {
    drinkware: ["mug", "travel-mug", "color-morph-mug", "water-bottle"],
    "wall-art": ["canvas", "framed-print", "poster", "metal-print", "wood-wall-art", "tapestry"],
    home: ["blanket", "pillow", "doormat", "beach-towel", "coasters", "sherpa-blanket"],
    pet: ["bandana", "pet-bed", "pet-bowl", "pet-id-tag"],
    apparel: ["t-shirt", "hoodie", "trucker-hat", "crew-socks"],
    "accessories-tech": ["phone-case", "tote", "mouse-pad", "acrylic-keychain"],
    "calendars-keepsakes": ["ornament", "calendar", "puzzle", "photo-block", "spiral-notebook", "photo-magnet", "sticker-sheet"],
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
  assert.deepEqual(mugPlus?.products.map((product) => product.id), [...giftProducts.filter((p) => p.category === "drinkware").map((p) => p.id), "x-tumbler"]);
});

test("multi-slot products fill every slot from the chosen photo and the next Chronicle photos", () => {
  const photos = ["a", "b", "c"].map((id) => ({ id }));
  const ids = (list: { id: string }[]) => list.map((photo) => photo.id);
  assert.deepEqual(ids(giftSlotPhotos({ slots: 4 }, photos, "b")), ["b", "c", "a", "b"]);
  assert.deepEqual(ids(giftSlotPhotos({ slots: 2 }, photos, "c")), ["c", "a"]);
  assert.deepEqual(ids(giftSlotPhotos({ slots: 2 }, [{ id: "only" }], "only")), ["only", "only"]);
  assert.deepEqual(ids(giftSlotPhotos({ slots: 1 }, photos, "c")), ["c"]);
  assert.deepEqual(ids(giftSlotPhotos({ slots: 4 }, photos, "missing")), ["a", "b", "c", "a"]);
  const many = Array.from({ length: 15 }, (_, index) => ({ id: "p" + index }));
  assert.deepEqual(ids(giftSlotPhotos({ slots: 13 }, many, "p2")), calendarImageOrder(calendarSlots(many, "p2").map((photo) => photo.id)));
  assert.deepEqual(giftSlotPhotos({ slots: 4 }, [], "a"), []);
  assert.equal(giftProduct("coasters")?.slots, 4);
  assert.equal(giftProduct("pet-id-tag")?.slots, 2);
});

test("multi-slot links stay well under Zazzle's length limit, even with signed-URL fallbacks", () => {
  const signed = "https://vkfbdnewvirkkmsdnaia.supabase.co/storage/v1/object/sign/chronicle-photos/" + "a".repeat(40) + "/photo.jpg?token=" + "t".repeat(560);
  const short = "https://www.goldenchronicle.com/api/gifts/i/" + "x".repeat(150) + ".jpg";
  for (const id of ["coasters", "pet-id-tag", "calendar"]) {
    const product = giftProduct(id)!;
    const signedLength = zazzleCreateUrl(product, Array.from({ length: product.slots }, () => signed)).length;
    const shortLength = zazzleCreateUrl(product, Array.from({ length: product.slots }, () => short)).length;
    if (id !== "calendar") assert.ok(signedLength < 8000, id + " signed link " + signedLength);
    assert.ok(shortLength < 8000, id + " short link " + shortLength);
  }
});

test("category chips are ordered with Apparel after Pet", () => {
  assert.deepEqual(
    giftCategoryGroups().map((group) => group.label),
    ["Drinkware", "Wall art", "Home", "Pet", "Apparel", "Accessories and tech", "Calendars and keepsakes"],
  );
  assert.equal(giftProduct("crew-socks")?.slots, 4);
});

test("the sold-out wireless charger is hidden, leaving 35 visible gifts and 4 in Accessories and tech", () => {
  assert.equal(giftProducts.length, 36);
  assert.equal(giftProduct("wireless-charger")?.hidden, true);
  assert.deepEqual(giftProducts.filter((product) => product.hidden).map((product) => product.id), ["wireless-charger"]);
  assert.equal(visibleGiftProducts.length, 35);
  assert.ok(!visibleGiftProducts.some((product) => product.id === "wireless-charger"));
  const groups = giftCategoryGroups();
  assert.equal(groups.reduce((sum, group) => sum + group.products.length, 0), 35);
  assert.equal(groups.find((group) => group.id === "accessories-tech")?.products.length, 4);
  assert.ok(!giftCategoryGroups(giftProducts).some((group) => group.products.some((product) => product.id === "wireless-charger")));
});
