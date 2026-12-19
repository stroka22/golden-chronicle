"use server";
import { withFilmPosters } from "@/lib/film-poster";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { registryConfig } from "@/lib/config";
import { isKeepsakeLayout, type KeepsakePageDraft } from "@/lib/keepsake/types";
import { parseBookText, parseCaption, parseMilestone, parseNotifyEmail, parseTakenOn } from "@/lib/keepsake/validate";
import { storagePath } from "@/lib/media-path";
import { photoMoveEligibility } from "@/lib/keepsake/library";
import { chunk, withThumbnails } from "@/lib/keepsake/thumbnail";
import { getVerifiedUser } from "@/lib/data";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function noticePath(path: string, message: string) {
  const [pathname, hash] = path.split("#");
  const separator = pathname.includes("?") ? "&" : "?";
  return `${pathname}${separator}notice=${encodeURIComponent(message)}${hash ? `#${hash}` : ""}`;
}

function libraryMessage(error: { code?: string; message?: string } | null, fallback: string) {
  const message = error?.message ?? "";
  if (message.includes("photo library cap")) return `This Chronicle already holds ${registryConfig.photoLibraryPerChronicle} photographs.`;
  if (message.includes("not owner") || message.includes("owner mismatch")) return "That Chronicle could not be opened.";
  if (message.includes("page cap")) return "This book already holds 100 pages.";
  if (message.includes("book cap")) return "This Chronicle already holds 12 books.";
  if (message.includes("layout mismatch") || message.includes("trim mismatch")) {
    return "A page in this book does not match its photographs.";
  }
  if (message.includes("photo mismatch")) return "A photograph in this book is no longer in the library.";
  if (message.includes("title length") || message.includes("years length") || message.includes("dedication length")) {
    return "Check the title page. One of the lines is too long.";
  }
  if (message.includes("notify email")) return "Enter an email address for the hardcover note.";
  if (
    error?.code === "PGRST202" ||
    error?.code === "PGRST205" ||
    error?.code === "42P01" ||
    /schema cache/i.test(message) ||
    /save_keepsake_book/i.test(message) ||
    /does not exist/i.test(message)
  ) {
    return "This is waiting on the keepsake migration. Apply it in Supabase, then try again.";
  }
  console.error(message || fallback);
  return fallback;
}

async function editor(chronicleId: string) {
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) return { ok: false as const, message: "Sign in to continue." };
  const { data, error } = await supabase
    .from("chronicles")
    .select("id, owner_id, slug, privacy, portrait_path")
    .eq("id", chronicleId)
    .maybeSingle();
  if (error || !data || data.owner_id !== user.id) {
    return { ok: false as const, message: "That Chronicle could not be opened." };
  }
  const { data: tokenRow } = await supabase
    .from("chronicle_share_tokens")
    .select("token")
    .eq("chronicle_id", chronicleId)
    .maybeSingle();
  const shareToken = (tokenRow?.token as string | undefined) ?? null;
  if (!shareToken) return { ok: false as const, message: "The share link is missing." };
  return { ok: true as const, supabase, user, chronicle: data, shareToken };
}

function refresh(chronicleId: string, slug: string) {
  revalidatePath(`/dashboard/chronicles/${chronicleId}`);
  revalidatePath(`/dashboard/chronicles/${chronicleId}/book`);
  revalidatePath(`/registry/${slug}`);
  revalidatePath("/dashboard");
}

export async function registerChroniclePhoto(input: {
  chronicleId: string;
  photoId: string;
  caption: string;
  takenOn: string;
  milestone: string;
  byteSize: number;
  width: number;
  height: number;
}) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  if (!uuidPattern.test(input.photoId)) return { ok: false as const, message: "The upload could not be recorded." };
  if (
    !Number.isInteger(input.width) ||
    !Number.isInteger(input.height) ||
    input.width < 1 ||
    input.height < 1 ||
    input.width > 8000 ||
    input.height > 8000
  ) {
    return { ok: false as const, message: "That photograph could not be measured." };
  }

  const caption = parseCaption(input.caption);
  if (!caption.ok) return caption;
  const taken = parseTakenOn(input.takenOn);
  if (!taken.ok) return taken;
  const milestone = parseMilestone(input.milestone);
  if (!milestone.ok) return milestone;

  let path: string;
  try {
    path = storagePath({
      ownerId: context.user.id,
      chronicleId: input.chronicleId,
      privacy: context.chronicle.privacy,
      shareToken: context.shareToken,
      mediaId: input.photoId,
      ext: "jpg",
    });
  } catch {
    return { ok: false as const, message: "That photograph could not be stored." };
  }

  const folder = path.split("/").slice(0, -1).join("/");
  const filename = path.split("/").pop() ?? "";
  // Search by file name: a folder can now hold hundreds of photographs and their thumbnails.
  const listed = await context.supabase.storage.from(registryConfig.photoBucket).list(folder, { limit: 20, search: filename });
  const found = listed.data?.find((file) => file.name === filename);
  const listedSize = Number(found?.metadata?.size ?? found?.metadata?.contentLength ?? 0);
  const byteSize = Number.isFinite(listedSize) && listedSize > 0 ? listedSize : input.byteSize;
  if (listed.error || !found || byteSize <= 0 || byteSize > registryConfig.maxLibraryPhotoBytes) {
    return { ok: false as const, message: "The photograph did not finish uploading. Try again." };
  }

  // One library: photographs stored by the older Plates uploader count toward the same cap.
  const [{ data: libraryIds }, { data: earlierPhotos }] = await Promise.all([
    context.supabase.from("chronicle_photos").select("id").eq("chronicle_id", input.chronicleId),
    context.supabase.from("media").select("id").eq("chronicle_id", input.chronicleId).eq("kind", "photo"),
  ]);
  const inLibrary = new Set((libraryIds ?? []).map((row) => row.id as string));
  const unmovedEarlier = (earlierPhotos ?? []).filter((row) => !inLibrary.has(row.id as string)).length;
  if (inLibrary.size + unmovedEarlier >= registryConfig.photoLibraryPerChronicle) {
    await context.supabase.storage.from(registryConfig.photoBucket).remove(withThumbnails([path]));
    return { ok: false as const, message: `This Chronicle already holds ${registryConfig.photoLibraryPerChronicle} photographs.` };
  }

  const [{ count: covers }, { count: existing }] = await Promise.all([
    context.supabase
      .from("chronicle_photos")
      .select("id", { count: "exact", head: true })
      .eq("chronicle_id", input.chronicleId)
      .eq("is_cover", true),
    context.supabase
      .from("chronicle_photos")
      .select("id", { count: "exact", head: true })
      .eq("chronicle_id", input.chronicleId),
  ]);

  const { error } = await context.supabase.from("chronicle_photos").insert({
    id: input.photoId,
    chronicle_id: input.chronicleId,
    owner_id: context.user.id,
    storage_path: path,
    caption: caption.value,
    taken_on: taken.value,
    milestone: milestone.value,
    position: existing ?? 0,
    is_cover: (covers ?? 0) === 0,
    width: input.width,
    height: input.height,
    byte_size: byteSize,
    content_type: "image/jpeg",
  });
  if (error) {
    await context.supabase.storage.from(registryConfig.photoBucket).remove(withThumbnails([path]));
    return { ok: false as const, message: libraryMessage(error, "The photograph could not be saved.") };
  }

  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

export async function updateChroniclePhoto(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const photoId = String(formData.get("photo_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#photographs`;
  const context = await editor(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const caption = parseCaption(String(formData.get("caption") ?? ""));
  if (!caption.ok) redirect(noticePath(back, caption.message));
  const taken = parseTakenOn(String(formData.get("taken_on") ?? ""));
  if (!taken.ok) redirect(noticePath(back, taken.message));
  const milestone = parseMilestone(String(formData.get("milestone") ?? ""));
  if (!milestone.ok) redirect(noticePath(back, milestone.message));
  const { error } = await context.supabase
    .from("chronicle_photos")
    .update({
      caption: caption.value,
      taken_on: taken.value,
      milestone: milestone.value,
    })
    .eq("id", photoId)
    .eq("chronicle_id", chronicleId);
  if (error) redirect(noticePath(back, libraryMessage(error, "The photograph could not be saved.")));
  refresh(chronicleId, context.chronicle.slug);
  redirect(noticePath(back, "Photograph saved."));
}

export async function deleteChroniclePhoto(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const photoId = String(formData.get("photo_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#photographs`;
  const context = await editor(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { data } = await context.supabase
    .from("chronicle_photos")
    .select("storage_path, is_cover")
    .eq("id", photoId)
    .eq("chronicle_id", chronicleId)
    .maybeSingle();
  if (!data) redirect(noticePath(back, "That photograph is already gone."));
  const removed = await context.supabase.storage.from(registryConfig.photoBucket).remove(withThumbnails([data.storage_path as string]));
  if (removed.error) redirect(noticePath(back, "The photograph could not be removed. Try again."));
  const { error } = await context.supabase.from("chronicle_photos").delete().eq("id", photoId).eq("chronicle_id", chronicleId);
  if (error) redirect(noticePath(back, "The photograph could not be removed."));
  if (data.is_cover) {
    const { data: next } = await context.supabase
      .from("chronicle_photos")
      .select("id")
      .eq("chronicle_id", chronicleId)
      .order("position", { ascending: true })
      .limit(1);
    const nextId = next?.[0]?.id as string | undefined;
    if (nextId) {
      await context.supabase.from("chronicle_photos").update({ is_cover: true }).eq("id", nextId).eq("chronicle_id", chronicleId);
    }
  }
  const { data: books } = await context.supabase.from("keepsake_books").select("id").eq("chronicle_id", chronicleId);
  for (const book of books ?? []) {
    const { data: pages } = await context.supabase
      .from("keepsake_pages")
      .select("id, keepsake_page_slots(slot)")
      .eq("book_id", book.id);
    const empty = (pages ?? [])
      .filter((page) => {
        const slots = page.keepsake_page_slots as unknown[] | null;
        return !slots || slots.length === 0;
      })
      .map((page) => page.id as string);
    if (empty.length > 0) await context.supabase.from("keepsake_pages").delete().in("id", empty);
  }
  refresh(chronicleId, context.chronicle.slug);
  redirect(noticePath(back, "Photograph removed."));
}

export async function setChronicleCover(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const photoId = String(formData.get("photo_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#photographs`;
  const context = await editor(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase
    .from("chronicle_photos")
    .update({ is_cover: true })
    .eq("id", photoId)
    .eq("chronicle_id", chronicleId);
  if (error) redirect(noticePath(back, libraryMessage(error, "The cover could not be set.")));
  refresh(chronicleId, context.chronicle.slug);
  redirect(noticePath(back, "Cover photograph set."));
}

export async function moveChroniclePhoto(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const photoId = String(formData.get("photo_id") ?? "");
  const direction = String(formData.get("direction") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#photographs`;
  const context = await editor(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  if (direction !== "earlier" && direction !== "later") redirect(noticePath(back, "That photograph could not be moved."));
  const { data, error } = await context.supabase
    .from("chronicle_photos")
    .select("id, position, created_at")
    .eq("chronicle_id", chronicleId)
    .order("position", { ascending: true })
    .order("created_at", { ascending: true });
  if (error || !data) redirect(noticePath(back, "The photographs could not be reordered."));
  const ids = data.map((row) => row.id as string);
  const index = ids.indexOf(photoId);
  const swapWith = direction === "earlier" ? index - 1 : index + 1;
  if (index < 0 || swapWith < 0 || swapWith >= ids.length) redirect(noticePath(back, "That photograph is already at the edge."));
  const next = ids.slice();
  const current = next[index];
  const neighbor = next[swapWith];
  if (!current || !neighbor) redirect(noticePath(back, "That photograph could not be moved."));
  next[index] = neighbor;
  next[swapWith] = current;
  for (const group of chunk(next.map((id, position) => ({ id, position })), 10)) {
    const results = await Promise.all(
      group.map((item) =>
        context.supabase.from("chronicle_photos").update({ position: item.position }).eq("id", item.id).eq("chronicle_id", chronicleId),
      ),
    );
    if (results.some((result) => result.error)) redirect(noticePath(back, "The photographs could not be reordered."));
  }
  refresh(chronicleId, context.chronicle.slug);
  redirect(noticePath(back, "Order saved."));
}

export async function updateChroniclePhotoDetails(input: {
  chronicleId: string;
  photoId: string;
  caption: string;
  takenOn: string;
  milestone: string;
}) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  const caption = parseCaption(input.caption);
  if (!caption.ok) return caption;
  const taken = parseTakenOn(input.takenOn);
  if (!taken.ok) return taken;
  const milestone = parseMilestone(input.milestone);
  if (!milestone.ok) return milestone;
  const { error } = await context.supabase
    .from("chronicle_photos")
    .update({ caption: caption.value, taken_on: taken.value, milestone: milestone.value })
    .eq("id", input.photoId)
    .eq("chronicle_id", input.chronicleId);
  if (error) return { ok: false as const, message: libraryMessage(error, "The photograph could not be saved.") };
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

export async function setChronicleCoverPhoto(input: { chronicleId: string; photoId: string }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  const { error } = await context.supabase
    .from("chronicle_photos")
    .update({ is_cover: true })
    .eq("id", input.photoId)
    .eq("chronicle_id", input.chronicleId);
  if (error) return { ok: false as const, message: libraryMessage(error, "The cover could not be set.") };
  // The main photo is one choice. A library photo wins over an earlier portrait.
  await context.supabase.from("chronicles").update({ portrait_path: null }).eq("id", input.chronicleId);
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

/** Makes a photograph stored by the older Plates uploader the Chronicle's main photo. */
export async function setEarlierPhotoAsMain(input: { chronicleId: string; mediaId: string }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  if (!uuidPattern.test(input.mediaId)) return { ok: false as const, message: "That photograph could not be found." };
  const { data } = await context.supabase
    .from("media")
    .select("storage_path, kind")
    .eq("id", input.mediaId)
    .eq("chronicle_id", input.chronicleId)
    .maybeSingle();
  if (!data || data.kind !== "photo") return { ok: false as const, message: "Choose a photograph." };
  const { error } = await context.supabase
    .from("chronicles")
    .update({ portrait_path: data.storage_path })
    .eq("id", input.chronicleId);
  if (error) return { ok: false as const, message: "The main photo could not be set." };
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

/** Caption and milestone for a film or an earlier photograph. */
export async function updateLibraryMedia(input: { chronicleId: string; mediaId: string; caption: string; eventId: string }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  if (!uuidPattern.test(input.mediaId)) return { ok: false as const, message: "That item could not be found." };
  const caption = parseCaption(input.caption);
  if (!caption.ok) return caption;
  const eventId = uuidPattern.test(input.eventId) ? input.eventId : null;
  const { error } = await context.supabase
    .from("media")
    .update({ caption: caption.value, event_id: eventId })
    .eq("id", input.mediaId)
    .eq("chronicle_id", input.chronicleId);
  if (error) return { ok: false as const, message: "That could not be saved." };
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

/** Removes a film or an earlier photograph, after the owner confirms in the sheet. */
export async function deleteLibraryMedia(input: { chronicleId: string; mediaId: string }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  if (!uuidPattern.test(input.mediaId)) return { ok: false as const, message: "That item could not be found." };
  const { data } = await context.supabase
    .from("media")
    .select("storage_path")
    .eq("id", input.mediaId)
    .eq("chronicle_id", input.chronicleId)
    .maybeSingle();
  if (!data) return { ok: false as const, message: "That item is already gone." };
  const removed = await context.supabase.storage.from(registryConfig.bucket).remove(withFilmPosters([data.storage_path as string]));
  if (removed.error) return { ok: false as const, message: "That could not be removed. Try again." };
  const { error } = await context.supabase.from("media").delete().eq("id", input.mediaId).eq("chronicle_id", input.chronicleId);
  if (error) return { ok: false as const, message: "That could not be removed." };
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

/**
 * Copies photographs stored by the older Plates uploader into the library so they can be the
 * cover, sit in the timeline, and go in a keepsake book. The library row reuses the plate's id.
 * Nothing is deleted: the original file and record stay, and every screen hides the original
 * once a library photograph with the same id exists.
 */
export async function moveEarlierPhotosIntoLibrary(input: { chronicleId: string }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message, moved: 0, skipped: 0 };
  const [{ data: earlier }, { data: library }] = await Promise.all([
    context.supabase
      .from("media")
      .select("id, storage_path, caption, byte_size, event_id, created_at")
      .eq("chronicle_id", input.chronicleId)
      .eq("kind", "photo")
      .order("created_at", { ascending: true }),
    context.supabase.from("chronicle_photos").select("id, is_cover").eq("chronicle_id", input.chronicleId),
  ]);
  const have = new Set((library ?? []).map((row) => row.id as string));
  let hasCover = (library ?? []).some((row) => row.is_cover);
  let position = (library ?? []).length;
  let moved = 0;
  let skipped = 0;
  let portrait = context.chronicle.portrait_path as string | null;
  for (const row of earlier ?? []) {
    if (have.has(row.id as string)) continue;
    const fit = photoMoveEligibility({
      storagePath: row.storage_path as string,
      byteSize: Number(row.byte_size),
      eventId: (row.event_id as string | null) ?? null,
    });
    if (!fit.ok) {
      skipped += 1;
      continue;
    }
    let nextPath: string;
    try {
      nextPath = storagePath({
        ownerId: context.user.id,
        chronicleId: input.chronicleId,
        privacy: context.chronicle.privacy,
        shareToken: context.shareToken,
        mediaId: row.id as string,
        ext: fit.ext,
      });
    } catch {
      skipped += 1;
      continue;
    }
    const copied = await context.supabase.storage
      .from(registryConfig.bucket)
      .copy(row.storage_path as string, nextPath, { destinationBucket: registryConfig.photoBucket });
    if (copied.error) {
      skipped += 1;
      continue;
    }
    const wasPortrait = portrait === row.storage_path;
    const { error } = await context.supabase.from("chronicle_photos").insert({
      id: row.id,
      chronicle_id: input.chronicleId,
      owner_id: context.user.id,
      storage_path: nextPath,
      caption: (row.caption as string | null) || null,
      position,
      is_cover: !hasCover || wasPortrait,
      byte_size: Number(row.byte_size),
      content_type: fit.contentType,
    });
    if (error) {
      // Undo only the copy this run made. The original stays untouched.
      await context.supabase.storage.from(registryConfig.photoBucket).remove([nextPath]);
      skipped += 1;
      continue;
    }
    hasCover = true;
    position += 1;
    moved += 1;
    if (wasPortrait) {
      await context.supabase.from("chronicles").update({ portrait_path: null }).eq("id", input.chronicleId);
      portrait = null;
    }
  }
  refresh(input.chronicleId, context.chronicle.slug);
  const message =
    moved === 0 && skipped === 0
      ? "Nothing to move."
      : `${moved} moved into the library.${skipped > 0 ? ` ${skipped} stay where they are (a PNG or GIF, over 8 MB, or tied to a milestone).` : ""}`;
  return { ok: true as const, message, moved, skipped };
}

export async function reorderChroniclePhotos(input: { chronicleId: string; orderedIds: string[] }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  if (!input.orderedIds.every((id) => uuidPattern.test(id))) {
    return { ok: false as const, message: "The photographs could not be reordered." };
  }
  // Up to 500 photographs: write positions ten at a time instead of one by one.
  const writes = input.orderedIds.map((id, position) => ({ id, position }));
  for (const group of chunk(writes, 10)) {
    const results = await Promise.all(
      group.map((item) =>
        context.supabase.from("chronicle_photos").update({ position: item.position }).eq("id", item.id).eq("chronicle_id", input.chronicleId),
      ),
    );
    if (results.some((result) => result.error)) return { ok: false as const, message: "The photographs could not be reordered." };
  }
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

export async function deleteChroniclePhotos(input: { chronicleId: string; photoIds: string[] }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  const ids = input.photoIds.filter((id) => uuidPattern.test(id));
  if (ids.length === 0) return { ok: false as const, message: "Choose a photograph to remove." };
  const rows: { id: string; storage_path: string; is_cover: boolean }[] = [];
  for (const group of chunk(ids, 100)) {
    const { data } = await context.supabase
      .from("chronicle_photos")
      .select("id, storage_path, is_cover")
      .eq("chronicle_id", input.chronicleId)
      .in("id", group);
    rows.push(...((data ?? []) as typeof rows));
  }
  if (rows.length === 0) return { ok: false as const, message: "Those photographs are already gone." };
  // Each photograph's thumbnail goes with it.
  for (const group of chunk(withThumbnails(rows.map((row) => row.storage_path)), 200)) {
    const removed = await context.supabase.storage.from(registryConfig.photoBucket).remove(group);
    if (removed.error) return { ok: false as const, message: "The photographs could not be removed. Try again." };
  }
  for (const group of chunk(rows.map((row) => row.id), 100)) {
    const { error } = await context.supabase.from("chronicle_photos").delete().eq("chronicle_id", input.chronicleId).in("id", group);
    if (error) return { ok: false as const, message: "The photographs could not be removed." };
  }
  // A photograph moved up from the older Plates keeps its original file. Removing it here removes that copy too.
  for (const group of chunk(ids, 100)) {
    const { data: originals } = await context.supabase
      .from("media")
      .select("id, storage_path")
      .eq("chronicle_id", input.chronicleId)
      .eq("kind", "photo")
      .in("id", group);
    if (originals && originals.length > 0) {
      await context.supabase.storage.from(registryConfig.bucket).remove(originals.map((row) => row.storage_path as string));
      await context.supabase.from("media").delete().eq("chronicle_id", input.chronicleId).in("id", originals.map((row) => row.id as string));
    }
  }
  if (rows.some((row) => row.is_cover)) {
    const { data: next } = await context.supabase
      .from("chronicle_photos")
      .select("id")
      .eq("chronicle_id", input.chronicleId)
      .order("position", { ascending: true })
      .limit(1);
    const nextId = next?.[0]?.id as string | undefined;
    if (nextId) {
      await context.supabase.from("chronicle_photos").update({ is_cover: true }).eq("id", nextId).eq("chronicle_id", input.chronicleId);
    }
  }
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

export async function saveKeepsakeBook(input: {
  chronicleId: string;
  bookId: string | null;
  title: string;
  yearsLabel: string;
  dedication: string;
  trimSize: string;
  notifyEmail: string;
  pages: KeepsakePageDraft[];
}) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  const text = parseBookText(input);
  if (!text.ok) return text;
  const email = parseNotifyEmail(input.notifyEmail);
  if (!email.ok) return email;
  if (!Array.isArray(input.pages) || input.pages.length > 100) {
    return { ok: false as const, message: "This book already holds 100 pages." };
  }
  const pages = input.pages.map((page) => {
    if (!isKeepsakeLayout(page.layout) || !Array.isArray(page.photoIds)) return null;
    const photoIds = page.photoIds.filter((id) => uuidPattern.test(id));
    if (photoIds.length !== page.photoIds.length) return null;
    if (page.layout === "two_up" && photoIds.length !== 2) return null;
    if (page.layout !== "two_up" && photoIds.length !== 1) return null;
    return { layout: page.layout, photoIds };
  });
  if (pages.some((page) => page == null)) {
    return { ok: false as const, message: "A page in this book does not match its photographs." };
  }
  const { data, error } = await context.supabase.rpc("save_keepsake_book", {
    p_chronicle_id: input.chronicleId,
    p_book_id: input.bookId,
    p_title: text.title,
    p_years_label: text.yearsLabel,
    p_dedication: text.dedication,
    p_trim: text.trimSize,
    p_notify_email: email.value,
    p_pages: pages,
  });
  if (error || typeof data !== "string") {
    return { ok: false as const, message: libraryMessage(error, "The book could not be saved.") };
  }
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const, bookId: data };
}
