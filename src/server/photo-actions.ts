"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { registryConfig } from "@/lib/config";
import { isKeepsakeLayout, type KeepsakePageDraft } from "@/lib/keepsake/types";
import { parseBookText, parseCaption, parseMilestone, parseNotifyEmail, parseTakenOn } from "@/lib/keepsake/validate";
import { storagePath } from "@/lib/media-path";
import { getVerifiedUser } from "@/lib/data";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function noticePath(path: string, message: string) {
  const [pathname, hash] = path.split("#");
  const separator = pathname.includes("?") ? "&" : "?";
  return `${pathname}${separator}notice=${encodeURIComponent(message)}${hash ? `#${hash}` : ""}`;
}

function libraryMessage(error: { code?: string; message?: string } | null, fallback: string) {
  const message = error?.message ?? "";
  if (message.includes("photo library cap")) return "This Chronicle already holds 100 photographs.";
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
    .select("id, owner_id, slug, privacy")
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
  const listed = await context.supabase.storage.from(registryConfig.photoBucket).list(folder, { limit: 200 });
  const found = listed.data?.find((file) => file.name === filename);
  const listedSize = Number(found?.metadata?.size ?? found?.metadata?.contentLength ?? 0);
  const byteSize = Number.isFinite(listedSize) && listedSize > 0 ? listedSize : input.byteSize;
  if (listed.error || !found || byteSize <= 0 || byteSize > registryConfig.maxLibraryPhotoBytes) {
    return { ok: false as const, message: "The photograph did not finish uploading. Try again." };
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
    await context.supabase.storage.from(registryConfig.photoBucket).remove([path]);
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
  const removed = await context.supabase.storage.from(registryConfig.photoBucket).remove([data.storage_path]);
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
  for (let position = 0; position < next.length; position += 1) {
    const id = next[position];
    if (!id) continue;
    const updated = await context.supabase
      .from("chronicle_photos")
      .update({ position })
      .eq("id", id)
      .eq("chronicle_id", chronicleId);
    if (updated.error) redirect(noticePath(back, "The photographs could not be reordered."));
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
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

export async function reorderChroniclePhotos(input: { chronicleId: string; orderedIds: string[] }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  if (!input.orderedIds.every((id) => uuidPattern.test(id))) {
    return { ok: false as const, message: "The photographs could not be reordered." };
  }
  for (let position = 0; position < input.orderedIds.length; position += 1) {
    const id = input.orderedIds[position];
    if (!id) continue;
    const updated = await context.supabase
      .from("chronicle_photos")
      .update({ position })
      .eq("id", id)
      .eq("chronicle_id", input.chronicleId);
    if (updated.error) return { ok: false as const, message: "The photographs could not be reordered." };
  }
  refresh(input.chronicleId, context.chronicle.slug);
  return { ok: true as const };
}

export async function deleteChroniclePhotos(input: { chronicleId: string; photoIds: string[] }) {
  const context = await editor(input.chronicleId);
  if (!context.ok) return { ok: false as const, message: context.message };
  const ids = input.photoIds.filter((id) => uuidPattern.test(id));
  if (ids.length === 0) return { ok: false as const, message: "Choose a photograph to remove." };
  const { data } = await context.supabase
    .from("chronicle_photos")
    .select("id, storage_path, is_cover")
    .eq("chronicle_id", input.chronicleId)
    .in("id", ids);
  const rows = data ?? [];
  if (rows.length === 0) return { ok: false as const, message: "Those photographs are already gone." };
  const removed = await context.supabase.storage.from(registryConfig.photoBucket).remove(rows.map((row) => row.storage_path as string));
  if (removed.error) return { ok: false as const, message: "The photographs could not be removed. Try again." };
  const { error } = await context.supabase.from("chronicle_photos").delete().eq("chronicle_id", input.chronicleId).in("id", ids);
  if (error) return { ok: false as const, message: "The photographs could not be removed." };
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
