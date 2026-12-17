import { NextResponse } from "next/server";
import { getVerifiedUser } from "@/lib/data";
import { registryConfig } from "@/lib/config";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { createAdminClient } from "@/lib/supabase/admin";
import { giftImageLinksReady, giftImageUrl, sealGiftImage } from "@/lib/gifts/image-token";
import { earlierPhotosToShow } from "@/lib/keepsake/library";
import {
  absoluteStorageUrl,
  calendarImageOrder,
  calendarSlots,
  giftProduct,
  isAllowedImageUrl,
  isUuid,
  zazzleCreateUrl,
} from "@/lib/gifts/zazzle";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Signed links handed to Zazzle last one hour: long enough for Zazzle to fetch the photo, then they expire. */
const giftSignedUrlSeconds = 60 * 60;

/** Zazzle starts answering 404/414 for links above roughly 8,060 characters (measured Dec 17, 2026). */
const zazzleMaxLinkLength = 8000;

type GiftPhotoRef = { id: string; bucket: string; path: string };

function back(request: Request, chronicleId: string, notice: string) {
  const url = new URL("/dashboard/chronicles/" + chronicleId + "/gifts", request.url);
  url.searchParams.set("notice", notice);
  return NextResponse.redirect(url, { status: 303, headers: { "Cache-Control": "private, no-store" } });
}

/**
 * Opens a Zazzle gift with the owner's chosen Chronicle photograph. Checks the signed-in user owns the
 * Chronicle, signs only the photographs this product needs, and redirects to Zazzle.
 */
export async function GET(request: Request, context: { params: Promise<{ chronicleId: string }> }) {
  const { chronicleId } = await context.params;
  const query = new URL(request.url).searchParams;
  const product = giftProduct(query.get("product"));
  const photoId = query.get("photo");

  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) {
    const next = "/dashboard/chronicles/" + chronicleId + "/gifts";
    return NextResponse.redirect(new URL("/login?next=" + encodeURIComponent(next), request.url), { status: 303 });
  }
  if (!isUuid(chronicleId)) return new Response("That Chronicle could not be opened.", { status: 404 });

  const { data: chronicle } = await supabase.from("chronicles").select("id, owner_id").eq("id", chronicleId).maybeSingle();
  if (!chronicle || chronicle.owner_id !== user.id) return new Response("That Chronicle could not be opened.", { status: 404 });
  if (!product) return back(request, chronicleId, "Choose one of the gifts.");
  if (!isUuid(photoId)) return back(request, chronicleId, "Choose a photograph first.");

  // The Chronicle's photographs in library order: library photos, then earlier photos not yet moved up.
  const [{ data: library }, { data: media }] = await Promise.all([
    supabase
      .from("chronicle_photos")
      .select("id, storage_path")
      .eq("chronicle_id", chronicleId)
      .order("position", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("media")
      .select("id, kind, storage_path, created_at")
      .eq("chronicle_id", chronicleId)
      .eq("kind", "photo")
      .order("created_at", { ascending: true }),
  ]);
  const libraryRows = (library ?? []) as { id: string; storage_path: string }[];
  const earlier = earlierPhotosToShow((media ?? []) as { id: string; storage_path: string }[], libraryRows.map((row) => row.id));
  const photos: GiftPhotoRef[] = [
    ...libraryRows.map((row) => ({ id: row.id, bucket: registryConfig.photoBucket, path: row.storage_path })),
    ...earlier.map((row) => ({ id: row.id, bucket: registryConfig.bucket, path: row.storage_path })),
  ];
  const chosen = photos.find((photo) => photo.id === photoId);
  if (!chosen) return back(request, chronicleId, "That photograph is not in this Chronicle.");

  const needed = product.slots === 13 ? calendarSlots(photos, chosen.id) : [chosen];

  // Short encrypted links on www.goldenchronicle.com (about 200 characters each). Supabase signed URLs
  // are about 600 characters, and 13 of them make the calendar link too long for Zazzle (414).
  let ready: string[] | null = null;
  if (giftImageLinksReady() && createAdminClient()) {
    const tokens = needed.map((photo) => sealGiftImage({ bucket: photo.bucket, path: photo.path }));
    if (tokens.every((token) => token !== null)) ready = (tokens as string[]).map(giftImageUrl);
  }

  // Fallback when the server key is not set (for example on a preview): one-hour signed URLs.
  if (!ready) {
    const env = getSupabaseEnv();
    if (!env) return back(request, chronicleId, "Gifts are not available right now.");
    const signed = new Map<string, string>();
    for (const bucket of [registryConfig.photoBucket, registryConfig.bucket]) {
      const paths = [...new Set(needed.filter((photo) => photo.bucket === bucket).map((photo) => photo.path))];
      if (paths.length === 0) continue;
      const { data } = await supabase.storage.from(bucket).createSignedUrls(paths, giftSignedUrlSeconds);
      (data ?? []).forEach((item, index) => {
        const path = item.path || paths[index];
        if (path && item.signedUrl && !item.error) signed.set(bucket + ":" + path, absoluteStorageUrl(item.signedUrl, env.url));
      });
    }
    const urls = needed.map((photo) => signed.get(photo.bucket + ":" + photo.path) ?? null);
    if (urls.some((url) => url === null)) return back(request, chronicleId, "That photograph could not be prepared. Please try again.");
    ready = urls as string[];
  }
  if (!ready.every(isAllowedImageUrl)) return back(request, chronicleId, "That photograph could not be prepared. Please try again.");

  const imageUrls = product.slots === 13 ? calendarImageOrder(ready) : ready;
  const target = zazzleCreateUrl(product, imageUrls);
  // Zazzle rejects links longer than about 8,060 characters.
  if (target.length > zazzleMaxLinkLength) {
    return back(request, chronicleId, "This gift could not be opened on Zazzle because the photo links are too long. Please try again later.");
  }
  return NextResponse.redirect(target, {
    status: 303,
    headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
  });
}
