// Zazzle "Make gifts": product templates in the Golden Chronicle Zazzle store and the link builders.
// Pure helpers with no server or DOM access, so they run under node --test.
//
// A Create-a-Product link opens the template on Zazzle with the owner's photograph already placed:
//   https://www.zazzle.com/api/create/at-<associate>?pd=<template>&ed=true&ax=Linkover&tc=goldenchronicle_gifts&t_image1_iid=<encoded image URL>
// Product previews use Zazzle's realview service, which takes t_imageN_url (not _iid).

export const zazzleAssociateId = "238311577277041472";
export const zazzleTrackingCode = "goldenchronicle_gifts";

/** Hosts Zazzle is allowed to fetch photographs from (declared in the Zazzle store settings). */
export const allowedImageHosts = ["www.goldenchronicle.com", "vkfbdnewvirkkmsdnaia.supabase.co"] as const;

/**
 * Product ids are plain strings so a new product is one entry in giftProducts and nothing else.
 */

/** Category tabs on the Make gifts page, in display order. */
export const giftCategories = [
  { id: "drinkware", label: "Drinkware" },
  { id: "wall-art", label: "Wall art" },
  { id: "home", label: "Home" },
  { id: "pet", label: "Pet" },
  { id: "apparel", label: "Apparel" },
  { id: "accessories-tech", label: "Accessories and tech" },
  { id: "calendars-keepsakes", label: "Calendars and keepsakes" },
] as const;

export type GiftCategoryId = (typeof giftCategories)[number]["id"];

export type GiftProduct = {
  /** Unique, URL-safe id used in ?product= on the open route. */
  id: string;
  name: string;
  note: string;
  templateId: string;
  /**
   * Number of photograph slots: 1, 4 for the coasters (image1-image4, one per coaster) and crew socks (image1 left sock, image2 right sock, image3 left calf, image4 right calf), 2 for the
   * pet ID tag (image1 front, image2 back), or 13 for the calendar (12 months plus the cover).
   */
  slots: number;
  /** Which category tab and heading the product sits under. */
  category: GiftCategoryId;
  /** Set to true to hide the product from the Make gifts page (e.g. sold out on Zazzle). Remove the line to show it again. */
  hidden?: boolean;
};

// To add a product: add one entry here (id, name, note, templateId, slots, category).
// The page, the category chips and the open route all read this list.

export const giftProducts: readonly GiftProduct[] = [
  { id: "mug", name: "Photo mug", note: "11 oz ceramic mug with one photo.", templateId: "256208625565518540", slots: 1, category: "drinkware" },
  { id: "blanket", name: "Fleece blanket", note: "50 × 60 in soft fleece with one photo.", templateId: "256429862677163321", slots: 1, category: "home" },
  { id: "canvas", name: "Wrapped canvas", note: "12 × 12 in canvas, ready to hang.", templateId: "256635219449615259", slots: 1, category: "wall-art" },
  { id: "ornament", name: "Round ornament", note: "Ceramic ornament for the tree.", templateId: "256997291094697742", slots: 1, category: "calendars-keepsakes" },
  { id: "framed-print", name: "Framed print", note: "12 × 12 in print in a frame.", templateId: "256917835392799570", slots: 1, category: "wall-art" },
  {
    id: "calendar",
    name: "2027 wall calendar",
    note: "Cover plus 12 months, filled from your Chronicle photos.",
    templateId: "256570560543121637",
    slots: 13,
    category: "calendars-keepsakes",
  },
  { id: "pillow", name: "Throw pillow", note: "16 × 16 in pillow with one photo.", templateId: "256672757976755804", slots: 1, category: "home" },
  { id: "phone-case", name: "iPhone case", note: "Tough case for iPhone 17 Pro.", templateId: "256139593977727084", slots: 1, category: "accessories-tech" },
  { id: "tote", name: "Tote bag", note: "Jumbo natural tote with one photo.", templateId: "256703222363253356", slots: 1, category: "accessories-tech" },
  { id: "puzzle", name: "Jigsaw puzzle", note: "11 × 14 in puzzle, 252 pieces.", templateId: "256735543557221891", slots: 1, category: "calendars-keepsakes" },
  { id: "photo-block", name: "Acrylic photo block", note: "5 × 7 in acrylic block, horizontal.", templateId: "256063082844373623", slots: 1, category: "calendars-keepsakes" },
  { id: "bandana", name: "Pet bandana", note: "22 in bandana with one photo.", templateId: "256054447021731644", slots: 1, category: "pet" },
  { id: "travel-mug", name: "Travel mug", note: "Insulated travel mug with one photo.", templateId: "256411905237145757", slots: 1, category: "drinkware" },
  { id: "color-morph-mug", name: "Color-changing mug", note: "Mug that reveals the photo when hot.", templateId: "256454838993198265", slots: 1, category: "drinkware" },
  { id: "water-bottle", name: "Water bottle", note: "18 oz water bottle with one photo.", templateId: "256140086578583266", slots: 1, category: "drinkware" },
  { id: "poster", name: "Poster", note: "20 × 20 in poster with one photo.", templateId: "256235637854268411", slots: 1, category: "wall-art" },
  { id: "metal-print", name: "Metal print", note: "16 × 20 in metal print with one photo.", templateId: "256390282294939629", slots: 1, category: "wall-art" },
  { id: "wood-wall-art", name: "Wood wall art", note: "12 × 12 in wood print with one photo.", templateId: "256367932591591444", slots: 1, category: "wall-art" },
  { id: "doormat", name: "Doormat", note: "18 × 24 in doormat with one photo.", templateId: "256924102943704672", slots: 1, category: "home" },
  { id: "beach-towel", name: "Beach towel", note: "70 × 35 in beach towel with one photo.", templateId: "256426275968709513", slots: 1, category: "home" },
  { id: "coasters", name: "Coasters", note: "Set of 4 coasters, filled from your Chronicle photos.", templateId: "256209905719536572", slots: 4, category: "home" },
  { id: "pet-bed", name: "Pet bed", note: "Large pet bed with one photo.", templateId: "256741344802476063", slots: 1, category: "pet" },
  { id: "pet-bowl", name: "Pet bowl", note: "Large pet bowl with one photo.", templateId: "256801656854194071", slots: 1, category: "pet" },
  { id: "pet-id-tag", name: "Pet ID tag", note: "Round tag: front photo, back from the next Chronicle photo.", templateId: "256071745012781073", slots: 2, category: "pet" },
  { id: "t-shirt", name: "T-shirt", note: "Men's basic tee with one photo on the front.", templateId: "256222197437974021", slots: 1, category: "apparel" },
  { id: "hoodie", name: "Hoodie", note: "Adult pullover hoodie with one photo on the front.", templateId: "256310607167434469", slots: 1, category: "apparel" },
  { id: "trucker-hat", name: "Trucker hat", note: "Trucker hat with one photo.", templateId: "256594068168760306", slots: 1, category: "apparel" },
  { id: "crew-socks", name: "Crew socks", note: "Pair of socks, filled from your Chronicle photos.", templateId: "256482296430453718", slots: 4, category: "apparel" },
  { id: "mouse-pad", name: "Mouse pad", note: "Mouse pad with one photo.", templateId: "256608244809603528", slots: 1, category: "accessories-tech" },
  { id: "wireless-charger", name: "Wireless charger", note: "Wireless charging pad with one photo.", templateId: "256072447702272271", slots: 1, category: "accessories-tech", hidden: true }, // sold out on Zazzle Dec 17, 2026
  { id: "spiral-notebook", name: "Spiral notebook", note: "Spiral notebook with one photo on the cover.", templateId: "256013367211293578", slots: 1, category: "calendars-keepsakes" },
  { id: "acrylic-keychain", name: "Acrylic keychain", note: "Acrylic keychain with one photo.", templateId: "256159342433910700", slots: 1, category: "accessories-tech" },
  { id: "photo-magnet", name: "Photo magnet", note: "3 × 4 in photo magnet.", templateId: "256981503316677800", slots: 1, category: "calendars-keepsakes" },
  { id: "sticker-sheet", name: "Sticker sheet", note: "Sheet of stickers with one photo.", templateId: "256798103763582495", slots: 1, category: "calendars-keepsakes" },
  { id: "sherpa-blanket", name: "Sherpa blanket", note: "50 × 60 in sherpa blanket with one photo.", templateId: "256638002219979209", slots: 1, category: "home" },
  { id: "tapestry", name: "Tapestry", note: "50 × 60 in tapestry with one photo.", templateId: "256094258518312008", slots: 1, category: "wall-art" },
];

/** Products shown on the Make gifts page: every entry in giftProducts that is not hidden. */
export const visibleGiftProducts: readonly GiftProduct[] = giftProducts.filter((product) => !product.hidden);

export function giftProduct(id: string | null | undefined): GiftProduct | null {
  return giftProducts.find((product) => product.id === id) ?? null;
}

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string | null | undefined): value is string {
  return typeof value === "string" && uuidPattern.test(value);
}

/** True when the URL is https on one of the hosts Zazzle may fetch from. */
export function isAllowedImageUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (allowedImageHosts as readonly string[]).includes(url.hostname);
  } catch {
    return false;
  }
}

/**
 * Makes a Supabase signed URL absolute when storage returns a relative path, and leaves absolute URLs alone.
 */
export function absoluteStorageUrl(signedUrl: string, supabaseUrl: string): string {
  if (/^https?:\/\//i.test(signedUrl)) return signedUrl;
  const base = supabaseUrl.replace(/\/+$/, "");
  if (signedUrl.startsWith("/storage/v1")) return base + signedUrl;
  return base + "/storage/v1" + (signedUrl.startsWith("/") ? signedUrl : "/" + signedUrl);
}

/**
 * The 13 calendar photographs: slot 0 is the cover (image13), slots 1-12 are January to December
 * (image1-image12). The chosen photo is the cover. Months follow the Chronicle's photo order,
 * starting with the photo after the chosen one, and repeat when there are fewer than 12 others.
 * With one photo, every slot uses it.
 */
export function calendarSlots<T extends { id: string }>(photos: readonly T[], chosenId: string): T[] {
  if (photos.length === 0) return [];
  const chosenIndex = Math.max(
    0,
    photos.findIndex((photo) => photo.id === chosenId),
  );
  const chosen = photos[chosenIndex]!;
  const months = Array.from({ length: 12 }, (_, index) => photos[(chosenIndex + 1 + index) % photos.length]!);
  return [chosen, ...months];
}

/** Create-a-Product link. imageUrls[0] fills image1; for the calendar, pass 13 URLs (cover last as image13). */
export function zazzleCreateUrl(product: GiftProduct, imageUrls: readonly string[]): string {
  const params = new URLSearchParams();
  params.set("pd", product.templateId);
  params.set("ed", "true");
  params.set("ax", "Linkover");
  params.set("tc", zazzleTrackingCode);
  const query = [params.toString()];
  imageUrls.forEach((url, index) => {
    query.push("t_image" + (index + 1) + "_iid=" + encodeURIComponent(url));
  });
  return "https://www.zazzle.com/api/create/at-" + zazzleAssociateId + "?" + query.join("&");
}

/**
 * Orders the calendar URLs for Zazzle: calendarSlots gives [cover, Jan..Dec]; Zazzle wants
 * image1..image12 = months and image13 = cover.
 */
export function calendarImageOrder(slots: readonly string[]): string[] {
  if (slots.length !== 13) return [...slots];
  return [...slots.slice(1), slots[0]!];
}

/** Preview image of a product with photographs placed. imageUrls follow Zazzle slot numbers from image1. */
export function zazzlePreviewUrl(product: GiftProduct, imageUrls: readonly string[], maxDim = 512): string {
  const query = ["pid=" + product.templateId, "max_dim=" + maxDim, "at=" + zazzleAssociateId];
  imageUrls.forEach((url, index) => {
    query.push("t_image" + (index + 1) + "_url=" + encodeURIComponent(url));
  });
  return "https://rlv.zazzle.com/svc/view?" + query.join("&");
}

/** Our own route that signs the chosen photograph and redirects to Zazzle. */
export function giftOpenPath(chronicleId: string, product: string, photoId: string): string {
  return "/api/gifts/" + chronicleId + "/open?product=" + product + "&photo=" + photoId;
}

export type GiftCategoryGroup = {
  id: GiftCategoryId;
  label: string;
  products: GiftProduct[];
};

/**
 * Products grouped by category in giftCategories order, keeping each category's list order.
 * Categories with no products are left out, so a category appears as soon as it has a product.
 */
export function giftCategoryGroups(products: readonly GiftProduct[] = visibleGiftProducts): GiftCategoryGroup[] {
  return giftCategories
    .map((category) => ({
      id: category.id,
      label: category.label,
      products: products.filter((product) => product.category === category.id && !product.hidden),
    }))
    .filter((group) => group.products.length > 0);
}

/** A category id from a query string or chip, or null when it isn't a category that has products. */
export function giftCategory(value: string | null | undefined, products: readonly GiftProduct[] = visibleGiftProducts): GiftCategoryId | null {
  const group = giftCategoryGroups(products).find((item) => item.id === value);
  return group ? group.id : null;
}

/**
 * The photographs for a product, in Zazzle image1..imageN order.
 * - 1 slot: the chosen photo.
 * - Calendar (13 slots): months in image1-image12, the chosen photo as the cover in image13.
 * - Other multi-slot products (coasters, pet ID tag): the chosen photo first, then the next
 *   Chronicle photos in order, repeating when there are fewer photos, so no slot is blank.
 */
export function giftSlotPhotos<T extends { id: string }>(product: Pick<GiftProduct, "slots">, photos: readonly T[], chosenId: string): T[] {
  if (photos.length === 0) return [];
  if (product.slots === 13) {
    const slots = calendarSlots(photos, chosenId);
    return slots.length === 13 ? [...slots.slice(1), slots[0]!] : slots;
  }
  const chosenIndex = Math.max(
    0,
    photos.findIndex((photo) => photo.id === chosenId),
  );
  const count = Math.max(1, product.slots);
  return Array.from({ length: count }, (_, index) => photos[(chosenIndex + index) % photos.length]!);
}
