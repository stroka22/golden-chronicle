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

export type GiftProductId =
  | "mug"
  | "blanket"
  | "canvas"
  | "ornament"
  | "framed-print"
  | "calendar"
  | "pillow"
  | "phone-case"
  | "tote"
  | "puzzle"
  | "photo-block"
  | "bandana";

export type GiftProduct = {
  id: GiftProductId;
  name: string;
  note: string;
  templateId: string;
  /** Number of photograph slots: 1, or 13 for the calendar (12 months plus the cover). */
  slots: number;
};

export const giftProducts: readonly GiftProduct[] = [
  { id: "mug", name: "Photo mug", note: "11 oz ceramic mug with one photo.", templateId: "256208625565518540", slots: 1 },
  { id: "blanket", name: "Fleece blanket", note: "50 × 60 in soft fleece with one photo.", templateId: "256429862677163321", slots: 1 },
  { id: "canvas", name: "Wrapped canvas", note: "12 × 12 in canvas, ready to hang.", templateId: "256635219449615259", slots: 1 },
  { id: "ornament", name: "Round ornament", note: "Ceramic ornament for the tree.", templateId: "256997291094697742", slots: 1 },
  { id: "framed-print", name: "Framed print", note: "12 × 12 in print in a frame.", templateId: "256917835392799570", slots: 1 },
  {
    id: "calendar",
    name: "2027 wall calendar",
    note: "Cover plus 12 months, filled from your Chronicle photos.",
    templateId: "256570560543121637",
    slots: 13,
  },
  { id: "pillow", name: "Throw pillow", note: "16 × 16 in pillow with one photo.", templateId: "256672757976755804", slots: 1 },
  { id: "phone-case", name: "iPhone case", note: "Tough case for iPhone 17 Pro.", templateId: "256139593977727084", slots: 1 },
  { id: "tote", name: "Tote bag", note: "Jumbo natural tote with one photo.", templateId: "256703222363253356", slots: 1 },
  { id: "puzzle", name: "Jigsaw puzzle", note: "11 × 14 in puzzle, 252 pieces.", templateId: "256735543557221891", slots: 1 },
  { id: "photo-block", name: "Acrylic photo block", note: "5 × 7 in acrylic block, horizontal.", templateId: "256063082844373623", slots: 1 },
  { id: "bandana", name: "Pet bandana", note: "22 in bandana with one photo.", templateId: "256054447021731644", slots: 1 },
];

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
export function giftOpenPath(chronicleId: string, product: GiftProductId, photoId: string): string {
  return "/api/gifts/" + chronicleId + "/open?product=" + product + "&photo=" + photoId;
}
