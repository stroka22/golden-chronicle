"use server";
import { notifyOwner, nowIso } from "@/lib/owner-alerts";
import { filmPosterPath, withFilmPosters } from "@/lib/film-poster";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { registryConfig } from "@/lib/config";
import { parseChronicleForm, parseTitledBody } from "@/lib/chronicle-form";
import { requestOrigin, safeNextPath } from "@/lib/http";
import {
  PASSWORD_SET_KEY,
  SIGN_IN_EMAIL_COOKIE,
  afterCodeSignInPath,
  authErrorMessage,
  normalizeSignInCode,
  normalizeSignInEmail,
  passwordProblem,
} from "@/lib/sign-in";
import { checkMediaMetadata, type MediaRegistration } from "@/lib/media-file";
import { relocateChroniclePhotos } from "@/lib/keepsake/relocate";
import { chunk, withThumbnails } from "@/lib/keepsake/thumbnail";
import { storagePath } from "@/lib/media-path";
import { isValidSlug, randomSlugSuffix, slugify } from "@/lib/slug";
import { getVerifiedUser } from "@/lib/data";
import { parseCarePlanForm, parseProfileForm, parseGroomingVisitForm, parseVetVisitForm, parseWeightForm } from "@/lib/chronicle-extras";
import type { ChroniclePrivacy } from "@/lib/config";

function noticePath(path: string, message: string) {
  const [pathname, hash] = path.split("#");
  const separator = pathname.includes("?") ? "&" : "?";
  return `${pathname}${separator}notice=${encodeURIComponent(message)}${hash ? `#${hash}` : ""}`;
}

function friendlyMessage(error: { code?: string; message?: string } | null, fallback: string) {
  const message = error?.message ?? "";
  if (message.includes("photo cap")) return `This Chronicle already holds ${registryConfig.photoLibraryPerChronicle} photographs.`;
  if (message.includes("video cap")) return `This Chronicle already holds ${registryConfig.videosPerChronicle} films.`;
  if (message.includes("section cap")) return "This Chronicle already holds 40 chapters.";
  if (message.includes("event cap")) return "This Chronicle already holds 300 milestones.";
  if (message.includes("health cap")) return "This health history already holds 300 records.";
  if (message.includes("vet visit cap")) return "This vet schedule already holds 500 visits.";
  if (message.includes("grooming visit cap")) return "This grooming log already holds 500 visits.";
  if (message.includes("weight log cap")) return "This weight log already holds 1,000 entries.";
  if (error?.code === "23505" && message.includes("chronicle_weights_date_key")) return "There is already a weight for that date. Remove it first to replace it.";
  if (error?.code === "23505" || message.includes("chronicles_slug")) {
    return "That web address is already in use.";
  }
  console.error(message || fallback);
  return fallback;
}

async function editorContext(chronicleId: string) {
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
  return {
    ok: true as const,
    supabase,
    user,
    chronicle: data,
    shareToken: (tokenRow?.token as string | undefined) ?? null,
  };
}

async function relocateMedia(
  context: Extract<Awaited<ReturnType<typeof editorContext>>, { ok: true }>,
  nextPrivacy: "private" | "link" | "public",
  shareToken: string,
) {
  const { data: media, error } = await context.supabase
    .from("media")
    .select("id, storage_path")
    .eq("chronicle_id", context.chronicle.id);
  if (error) return "The photographs could not be prepared for the new privacy setting.";

  let portrait = context.chronicle.portrait_path as string | null;
  for (const item of media ?? []) {
    const ext = String(item.storage_path).split(".").pop()?.toLowerCase() ?? "";
    let nextPath: string;
    try {
      nextPath = storagePath({
        ownerId: context.user.id,
        chronicleId: context.chronicle.id,
        privacy: nextPrivacy,
        shareToken,
        mediaId: item.id,
        ext,
      });
    } catch {
      return "A file in this Chronicle uses an unsupported name.";
    }
    if (nextPath === item.storage_path) continue;
    const moved = await context.supabase.storage.from(registryConfig.bucket).move(item.storage_path, nextPath);
    const posterFrom = filmPosterPath(item.storage_path);
    const posterTo = filmPosterPath(nextPath);
    // A film's preview picture lives next to it and moves with it. A missing poster is fine.
    if (!moved.error && posterFrom && posterTo) await context.supabase.storage.from(registryConfig.bucket).move(posterFrom, posterTo);
    if (moved.error) return "The files could not be moved for the new privacy setting. Try again.";
    const updated = await context.supabase.from("media").update({ storage_path: nextPath }).eq("id", item.id);
    if (updated.error) return "A file moved, but its record could not be updated. Try again.";
    if (portrait === item.storage_path) {
      portrait = nextPath;
      await context.supabase.from("chronicles").update({ portrait_path: nextPath }).eq("id", context.chronicle.id);
    }
  }
  return null;
}

export async function createChronicle(formData: FormData) {
  const parsed = parseChronicleForm(formData, { slugRequired: false });
  if (!parsed.ok) redirect(noticePath("/dashboard/chronicles/new", parsed.message));

  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) redirect(noticePath("/login", "Sign in to begin a Chronicle."));

  await supabase.from("profiles").upsert({ id: user.id }, { onConflict: "id", ignoreDuplicates: true });

  let slug = parsed.value.slug && isValidSlug(parsed.value.slug) ? parsed.value.slug : slugify(parsed.value.name);
  if (!isValidSlug(slug)) slug = "chronicle";

  let createdId: string | null = null;
  let failure = "The Chronicle could not be begun.";
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const { data, error } = await supabase
      .from("chronicles")
      .insert({
        owner_id: user.id,
        name: parsed.value.name,
        slug,
        status: parsed.value.status,
        date_kind: parsed.value.dateKind,
        birth_date: parsed.value.birthDate,
        passing_date: parsed.value.passingDate,
        location: parsed.value.location,
        dedication: parsed.value.dedication,
        privacy: parsed.value.privacy,
      })
      .select("id")
      .single();
    if (!error && data) {
      createdId = data.id;
      break;
    }
    if (error?.code === "23505") {
      slug = `${slugify(parsed.value.name)}-${randomSlugSuffix()}`.replace(/[^a-z0-9-]/g, "").slice(0, 80);
      if (!isValidSlug(slug)) slug = `chronicle-${randomSlugSuffix()}`;
      continue;
    }
    failure = friendlyMessage(error, failure);
    break;
  }

  if (!createdId) redirect(noticePath("/dashboard/chronicles/new", failure));
  try {
    notifyOwner({
      type: "chronicle.created",
      chronicleName: parsed.value.name,
      slug,
      privacy: parsed.value.privacy,
      status: parsed.value.status,
      ownerEmail: user.email ?? null,
      at: nowIso(),
    });
  } catch {
    // Alerts never block starting a Chronicle.
  }
  revalidatePath("/dashboard");
  revalidatePath("/registry");
  redirect(`/dashboard/chronicles/${createdId}?notice=${encodeURIComponent("Chronicle begun.")}`);
}

export async function updateChronicle(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const parsed = parseChronicleForm(formData, { slugRequired: true });
  const back = `/dashboard/chronicles/${id}`;
  if (!parsed.ok || !parsed.value.slug) redirect(noticePath(back, parsed.ok ? "A web address is required." : parsed.message));

  const context = await editorContext(id);
  if (!context.ok || !context.shareToken) redirect(noticePath("/dashboard", context.ok ? "The share link is missing." : context.message));

  // The dashboard sets privacy with its own switch; the title page form only sends it when creating.
  const privacy: ChroniclePrivacy = formData.has("privacy") ? parsed.value.privacy : context.chronicle.privacy;
  if (privacy !== context.chronicle.privacy) {
    const moved = await movePrivacyFiles(context, privacy, context.shareToken);
    if (moved) redirect(noticePath(back, moved));
  }

  const { error } = await context.supabase
    .from("chronicles")
    .update({
      name: parsed.value.name,
      slug: parsed.value.slug,
      date_kind: parsed.value.dateKind,
      birth_date: parsed.value.birthDate,
      location: parsed.value.location,
      dedication: parsed.value.dedication,
      privacy,
    })
    .eq("id", id);

  if (error) redirect(noticePath(back, friendlyMessage(error, "The Chronicle could not be saved.")));
  revalidatePath("/dashboard");
  revalidatePath("/registry");
  revalidatePath(`/registry/${context.chronicle.slug}`);
  revalidatePath(`/registry/${parsed.value.slug}`);
  redirect(noticePath(back, "Saved."));
}

/** Moves films, earlier photos and library photos into the folder for the new privacy. Returns a message on failure. */
async function movePrivacyFiles(
  context: Extract<Awaited<ReturnType<typeof editorContext>>, { ok: true }>,
  privacy: ChroniclePrivacy,
  shareToken: string,
) {
  const relocation = await relocateMedia(context, privacy, shareToken);
  if (relocation) return relocation;
  return relocateChroniclePhotos(context.supabase, {
    ownerId: context.user.id,
    chronicleId: context.chronicle.id,
    privacy,
    shareToken,
  });
}

/** The privacy switch on the dashboard: Public on, or Private / Secret link when off. Saves at once. */
export async function setChroniclePrivacy(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = `/dashboard/chronicles/${id}#privacy`;
  const value = formData.get("privacy");
  if (value !== "public" && value !== "link" && value !== "private") redirect(noticePath(back, "Choose who can see this Chronicle."));
  const privacy: ChroniclePrivacy = value;
  const context = await editorContext(id);
  if (!context.ok || !context.shareToken) redirect(noticePath("/dashboard", context.ok ? "The share link is missing." : context.message));
  if (privacy === context.chronicle.privacy) redirect(back);

  const moved = await movePrivacyFiles(context, privacy, context.shareToken);
  if (moved) redirect(noticePath(back, moved));
  const { error } = await context.supabase.from("chronicles").update({ privacy }).eq("id", id);
  if (error) {
    // Put the files back where the saved setting expects them, so the page keeps working.
    const fresh = await editorContext(id);
    if (fresh.ok) await movePrivacyFiles(fresh, context.chronicle.privacy, context.shareToken);
    redirect(noticePath(back, friendlyMessage(error, "The privacy setting could not be saved. Try again.")));
  }
  revalidatePath("/dashboard");
  revalidatePath("/registry");
  revalidatePath(`/registry/${context.chronicle.slug}`);
  const message =
    privacy === "public"
      ? "Public. The Chronicle is listed in the registry and anyone can read it."
      : privacy === "link"
        ? "Not public. Only people with the secret link can open it."
        : "Not public. Private, so only you can open it.";
  redirect(noticePath(back, message));
}

export async function rotateShareToken(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = `/dashboard/chronicles/${id}`;
  const context = await editorContext(id);
  if (!context.ok || !context.shareToken) redirect(noticePath("/dashboard", "The share link could not be rotated."));

  const nextToken = randomBytes(32).toString("hex");
  if (context.chronicle.privacy === "link") {
    const relocation = await relocateMedia(context, "link", nextToken);
    if (relocation) redirect(noticePath(back, relocation));
    const photoMove = await relocateChroniclePhotos(context.supabase, {
      ownerId: context.user.id,
      chronicleId: context.chronicle.id,
      privacy: "link",
      shareToken: nextToken,
    });
    if (photoMove) redirect(noticePath(back, photoMove));
  }
  const { error } = await context.supabase
    .from("chronicle_share_tokens")
    .update({ token: nextToken })
    .eq("chronicle_id", id);
  if (error) redirect(noticePath(back, "The share link could not be rotated."));
  revalidatePath(back);
  redirect(noticePath(back, "A new secret link is ready. The previous link no longer opens this Chronicle."));
}

export async function deleteChronicle(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  if (formData.get("confirm") !== "yes") {
    redirect(noticePath(`/dashboard/chronicles/${id}`, "Confirm that you want to remove this Chronicle."));
  }
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { data: media } = await context.supabase.from("media").select("storage_path").eq("chronicle_id", id);
  const paths = (media ?? []).map((item) => item.storage_path as string);
  if (paths.length > 0) {
    await context.supabase.storage.from(registryConfig.bucket).remove(withFilmPosters(paths));
  }
  const { data: library, error: libraryError } = await context.supabase
    .from("chronicle_photos")
    .select("storage_path")
    .eq("chronicle_id", id);
  if (!libraryError) {
    const photoPaths = (library ?? []).map((item) => item.storage_path as string);
    if (photoPaths.length > 0) {
      for (const group of chunk(withThumbnails(photoPaths), 200)) {
        await context.supabase.storage.from(registryConfig.photoBucket).remove(group);
      }
    }
  }
  const { error } = await context.supabase.from("chronicles").delete().eq("id", id);
  if (error) redirect(noticePath(`/dashboard/chronicles/${id}`, "The Chronicle could not be removed."));
  revalidatePath("/dashboard");
  revalidatePath("/registry");
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath("/dashboard", "The Chronicle has been removed."));
}

export async function updateDisplayName(formData: FormData) {
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) redirect(noticePath("/login", "Sign in to continue."));
  const raw = String(formData.get("display_name") ?? "").trim().replace(/\s+/g, " ");
  if (raw.length > registryConfig.maxNameChars) {
    redirect(noticePath("/dashboard", "That name is too long."));
  }
  await supabase.from("profiles").upsert({ id: user.id }, { onConflict: "id", ignoreDuplicates: true });
  const { error } = await supabase.from("profiles").update({ display_name: raw || null }).eq("id", user.id);
  if (error) redirect(noticePath("/dashboard", "Your name could not be saved."));
  revalidatePath("/dashboard");
  redirect(noticePath("/dashboard", "Your name is saved. It stays off the public page."));
}

async function nextPosition(supabase: NonNullable<Awaited<ReturnType<typeof getVerifiedUser>>["supabase"]>, table: "chronicle_sections" | "life_events", chronicleId: string) {
  const { data } = await supabase.from(table).select("position").eq("chronicle_id", chronicleId).order("position", { ascending: false }).limit(1);
  return ((data?.[0]?.position as number | undefined) ?? 0) + 1;
}

export async function addSection(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = `/dashboard/chronicles/${id}#chapters`;
  const parsed = parseTitledBody(formData, { bodyMax: registryConfig.maxSectionChars, bodyRequired: true });
  if (!parsed.ok || !parsed.value.body) redirect(noticePath(back, parsed.ok ? "The passage cannot be empty." : parsed.message));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const position = await nextPosition(context.supabase, "chronicle_sections", id);
  const { error } = await context.supabase.from("chronicle_sections").insert({
    chronicle_id: id,
    title: parsed.value.title,
    body: parsed.value.body,
    position,
  });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The chapter could not be added.")));
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Chapter added."));
}

export async function updateSection(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const sectionId = String(formData.get("section_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#chapters`;
  const parsed = parseTitledBody(formData, { bodyMax: registryConfig.maxSectionChars, bodyRequired: true });
  if (!parsed.ok || !parsed.value.body) redirect(noticePath(back, parsed.ok ? "The passage cannot be empty." : parsed.message));
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase
    .from("chronicle_sections")
    .update({ title: parsed.value.title, body: parsed.value.body })
    .eq("id", sectionId)
    .eq("chronicle_id", chronicleId);
  if (error) redirect(noticePath(back, "The chapter could not be saved."));
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Chapter saved."));
}

export async function deleteSection(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const sectionId = String(formData.get("section_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#chapters`;
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  await context.supabase.from("chronicle_sections").delete().eq("id", sectionId).eq("chronicle_id", chronicleId);
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Chapter removed."));
}

export async function moveSection(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const sectionId = String(formData.get("section_id") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;
  const back = `/dashboard/chronicles/${chronicleId}#chapters`;
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { data } = await context.supabase
    .from("chronicle_sections")
    .select("id, position")
    .eq("chronicle_id", chronicleId)
    .order("position", { ascending: true })
    .order("created_at", { ascending: true });
  const rows = data ?? [];
  const index = rows.findIndex((row) => row.id === sectionId);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= rows.length) redirect(back);
  const next = [...rows];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  for (let position = 0; position < next.length; position += 1) {
    if (next[position].position !== position + 1) {
      await context.supabase.from("chronicle_sections").update({ position: position + 1 }).eq("id", next[position].id);
    }
  }
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(back);
}

export async function addEvent(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = `/dashboard/chronicles/${id}#milestones`;
  const parsed = parseTitledBody(formData, { bodyMax: registryConfig.maxEventChars, bodyRequired: false });
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  if (!parsed.value.date) redirect(noticePath(back, "A milestone needs a date."));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const position = await nextPosition(context.supabase, "life_events", id);
  const { error } = await context.supabase.from("life_events").insert({
    chronicle_id: id,
    title: parsed.value.title,
    body: parsed.value.body,
    event_date: parsed.value.date,
    position,
  });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The milestone could not be added.")));
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Milestone added."));
}

export async function updateEvent(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const eventId = String(formData.get("event_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#milestones`;
  const parsed = parseTitledBody(formData, { bodyMax: registryConfig.maxEventChars, bodyRequired: false });
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  if (!parsed.value.date) redirect(noticePath(back, "A milestone needs a date."));
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase
    .from("life_events")
    .update({ title: parsed.value.title, body: parsed.value.body, event_date: parsed.value.date })
    .eq("id", eventId)
    .eq("chronicle_id", chronicleId);
  if (error) redirect(noticePath(back, "The milestone could not be saved."));
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Milestone saved."));
}

export async function deleteEvent(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const eventId = String(formData.get("event_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#milestones`;
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  await context.supabase.from("life_events").delete().eq("id", eventId).eq("chronicle_id", chronicleId);
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Milestone removed."));
}

export async function addHealth(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = `/dashboard/chronicles/${id}#health`;
  const parsed = parseTitledBody(formData, { bodyMax: registryConfig.maxHealthChars, bodyRequired: false });
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  if (!parsed.value.date) redirect(noticePath(back, "A health note needs a date."));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase.from("health_records").insert({
    chronicle_id: id,
    title: parsed.value.title,
    notes: parsed.value.body,
    record_date: parsed.value.date,
  });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The health note could not be added.")));
  redirect(noticePath(back, "Health note saved. It is visible only to you."));
}

export async function deleteHealth(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const recordId = String(formData.get("record_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#health`;
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  await context.supabase.from("health_records").delete().eq("id", recordId).eq("chronicle_id", chronicleId);
  redirect(noticePath(back, "Health note removed."));
}

export async function registerMedia(input: MediaRegistration) {
  const context = await editorContext(input.chronicleId);
  if (!context.ok || !context.shareToken) {
    return { ok: false as const, message: context.ok ? "The share link is missing." : context.message };
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.mediaId)) {
    return { ok: false as const, message: "The upload could not be recorded." };
  }

  const contentTypeByExt: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
  };
  const contentType = contentTypeByExt[input.ext.toLowerCase()];
  if (!contentType) return { ok: false as const, message: "That file type is not kept in a Chronicle." };
  const checked = checkMediaMetadata({
    contentType,
    byteSize: input.byteSize,
    durationSeconds: input.durationSeconds,
  });
  if (!checked.ok || checked.kind !== input.kind) {
    return { ok: false as const, message: checked.ok ? "That file type does not match." : checked.message };
  }

  let path: string;
  try {
    path = storagePath({
      ownerId: context.user.id,
      chronicleId: input.chronicleId,
      privacy: context.chronicle.privacy,
      shareToken: context.shareToken,
      mediaId: input.mediaId,
      ext: checked.ext,
    });
  } catch {
    return { ok: false as const, message: "That file type is not kept in a Chronicle." };
  }

  const folder = path.split("/").slice(0, -1).join("/");
  const filename = path.split("/").pop() ?? "";
  const listed = await context.supabase.storage.from(registryConfig.bucket).list(folder, { limit: 200 });
  const found = listed.data?.some((file) => file.name === filename);
  if (listed.error || !found) {
    return { ok: false as const, message: "The file did not finish uploading. Try again." };
  }

  const caption = input.caption.trim().replace(/\s+/g, " ").slice(0, registryConfig.maxCaptionChars);
  const { error } = await context.supabase.from("media").insert({
    id: input.mediaId,
    chronicle_id: input.chronicleId,
    owner_id: context.user.id,
    event_id: input.eventId || null,
    kind: checked.kind,
    storage_path: path,
    caption: caption || null,
    byte_size: checked.byteSize,
    duration_seconds: checked.durationSeconds,
  });
  if (error) {
    await context.supabase.storage.from(registryConfig.bucket).remove([path]);
    return { ok: false as const, message: friendlyMessage(error, "The file could not be saved.") };
  }
  revalidatePath(`/dashboard/chronicles/${input.chronicleId}`);
  revalidatePath(`/registry/${context.chronicle.slug}`);
  return { ok: true as const };
}

// ---------------------------------------------------------------------------
// Sign-in: email and password, with a one-time email code as the backup.
// ---------------------------------------------------------------------------

async function rememberSignInEmail(email: string) {
  try {
    // Lets the code form fill in the email. It stays in this browser only.
    (await cookies()).set(SIGN_IN_EMAIL_COOKIE, email, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60,
    });
  } catch {
    // Remembering the email is only a convenience.
  }
}

async function forgetSignInEmail() {
  try {
    (await cookies()).delete(SIGN_IN_EMAIL_COOKIE);
  } catch {
    // The remembered email is only a convenience.
  }
}

function safeNextFrom(formData: FormData) {
  const rawNext = String(formData.get("next") ?? "/dashboard");
  return safeNextPath(rawNext.startsWith("/") ? rawNext : "/dashboard");
}

function pagePath(page: string, params: Record<string, string>) {
  const query = new URLSearchParams(params);
  return `${page}?${query.toString()}`;
}

function logAuthError(where: string, error: { code?: string; status?: number } | null) {
  // Log only the error code and status, never the email, password, or code.
  if (error) console.error(`auth ${where}: ${error.code ?? "unknown"} ${error.status ?? ""}`.trim());
}

export async function signInWithPassword(formData: FormData) {
  const next = safeNextFrom(formData);
  const email = normalizeSignInEmail(String(formData.get("email") ?? ""));
  const password = String(formData.get("password") ?? "");
  const back = (message: string) => pagePath("/login", { notice: message, next });
  if (!email) redirect(back("Enter the email address you use for Golden Chronicle."));
  if (!password) redirect(back("Enter your password, or use “Email me a code” below."));
  const { supabase } = await getVerifiedUser();
  if (!supabase) redirect(noticePath("/login", "The registry is not connected yet."));
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    logAuthError("password sign-in", error);
    await rememberSignInEmail(email);
    redirect(back(authErrorMessage(error, "password-signin")));
  }
  await forgetSignInEmail();
  redirect(next);
}

// Backup sign-in: emails a 6-digit code. On the sign-in page it never creates an
// account; on the sign-up page it may, so someone can start without a password.
export async function sendSignInCode(formData: FormData) {
  const next = safeNextFrom(formData);
  const from = String(formData.get("from") ?? "") === "signup" ? "/signup" : "/login";
  const email = normalizeSignInEmail(String(formData.get("email") ?? ""));
  if (!email) redirect(pagePath(from, { notice: "Enter the email address you want to use.", next }));
  const { supabase } = await getVerifiedUser();
  if (!supabase) redirect(noticePath("/login", "The registry is not connected yet."));
  const origin = await requestOrigin();
  const redirectTo = `${origin}/auth/confirm?next=${encodeURIComponent(next)}`;
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: redirectTo, shouldCreateUser: from === "/signup" },
  });
  // On sign-in, an unknown email gets "Signups not allowed for otp". Say the same thing
  // either way, so the page does not reveal which emails have accounts.
  const unknownEmail = from === "/login" && (error?.code === "otp_disabled" || /signups not allowed/i.test(error?.message ?? ""));
  if (error && !unknownEmail) {
    logAuthError("send code", error);
    redirect(pagePath(from, { notice: authErrorMessage(error, "send-code"), next }));
  }
  await rememberSignInEmail(email);
  redirect(
    pagePath(from, {
      step: "code",
      next,
      notice: unknownEmail
        ? "If that email has a Golden Chronicle account, we sent it a 6-digit code. New here? Create your place from the link below."
        : "Check your email for a 6-digit code. Stay in this browser and enter the code below. If you don’t see our email, check your spam folder.",
    }),
  );
}

/** @deprecated Kept so older forms that still post here keep working. */
export async function sendMagicLink(formData: FormData) {
  return sendSignInCode(formData);
}

// One-time code sign-in. Typing the code from the email on this page signs the
// person in, in whichever browser they use.
export async function verifySignInCode(formData: FormData) {
  const next = safeNextFrom(formData);
  const from = String(formData.get("from") ?? "") === "signup" ? "/signup" : "/login";
  const email = normalizeSignInEmail(String(formData.get("email") ?? ""));
  const token = normalizeSignInCode(String(formData.get("code") ?? ""));
  const back = (message: string) => pagePath(from, { notice: message, next, step: "code" });
  if (!email) redirect(back("Enter the email address the code was sent to."));
  if (!token) redirect(back("Enter the 6-digit code from the email."));
  const { supabase } = await getVerifiedUser();
  if (!supabase) redirect(noticePath("/login", "The registry is not connected yet."));
  // type "email" checks both the sign-up token (new accounts) and the magic-link token (existing accounts).
  let { data, error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
  if (error && from === "/signup") {
    ({ data, error } = await supabase.auth.verifyOtp({ email, token, type: "signup" }));
  }
  if (error || !data.user) {
    logAuthError("verify code", error);
    redirect(back(authErrorMessage(error ?? { code: "otp_expired" }, "verify-code")));
  }
  await forgetSignInEmail();
  redirect(afterCodeSignInPath(data.user.user_metadata, next));
}

export async function signUpWithPassword(formData: FormData) {
  const next = safeNextFrom(formData);
  const email = normalizeSignInEmail(String(formData.get("email") ?? ""));
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("password_confirm") ?? "");
  const back = (message: string) => pagePath("/signup", { notice: message, next });
  if (!email) redirect(back("Enter the email address you want to use."));
  const problem = passwordProblem(password, confirm);
  if (problem) redirect(back(problem));
  const { supabase } = await getVerifiedUser();
  if (!supabase) redirect(noticePath("/signup", "The registry is not connected yet."));
  const origin = await requestOrigin();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/confirm?next=${encodeURIComponent(next)}`,
      data: { [PASSWORD_SET_KEY]: true },
    },
  });
  if (error) {
    logAuthError("sign-up", error);
    await rememberSignInEmail(email);
    redirect(back(authErrorMessage(error, "signup")));
  }
  // With email confirmation on, an email that already has a confirmed account comes
  // back as a placeholder user with no identities, and no email is sent.
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    await rememberSignInEmail(email);
    redirect(back("There is already an account with that email. Sign in, or use “Email me a code” on the sign-in page."));
  }
  if (data.session) {
    // Email confirmation is off: the account is ready now.
    await forgetSignInEmail();
    redirect(next);
  }
  await rememberSignInEmail(email);
  redirect(
    pagePath("/signup", {
      step: "code",
      next,
      notice: "Check your email for a 6-digit code to confirm your account. Stay in this browser and enter the code below. If you don’t see our email, check your spam folder.",
    }),
  );
}

async function savePassword(formData: FormData, mode: "setup" | "change") {
  const next = safeNextFrom(formData);
  const back = (message: string) =>
    pagePath("/dashboard/password", mode === "setup" ? { setup: "1", next, notice: message } : { next, notice: message });
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("password_confirm") ?? "");
  const problem = passwordProblem(password, confirm);
  if (problem) redirect(back(problem));
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) redirect(noticePath("/login", "Sign in to continue."));
  const { error } = await supabase.auth.updateUser({ password, data: { [PASSWORD_SET_KEY]: true } });
  if (error) {
    logAuthError("set password", error);
    redirect(back(authErrorMessage(error, "set-password")));
  }
  revalidatePath("/dashboard");
  redirect(noticePath(next, mode === "setup" ? "Your password is saved. Next time, sign in with your email and password." : "Your password is changed."));
}

export async function setPassword(formData: FormData) {
  return savePassword(formData, String(formData.get("setup") ?? "") === "1" ? "setup" : "change");
}

export async function skipPasswordSetup(formData: FormData) {
  redirect(safeNextFrom(formData));
}

// ---------------------------------------------------------------------------
// Personality (public story) and private care: plan, vet schedule, weights.
// ---------------------------------------------------------------------------

export async function saveProfile(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#personality";
  const parsed = parseProfileForm(formData);
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase
    .from("chronicle_profiles")
    .upsert({ chronicle_id: id, ...parsed.value }, { onConflict: "chronicle_id" });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The personality profile could not be saved.")));
  revalidatePath("/registry/" + context.chronicle.slug);
  redirect(noticePath(back, "Personality saved. It shows on the Chronicle page for anyone who can open it."));
}

export async function saveCarePlan(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#care-plan";
  const parsed = parseCarePlanForm(formData);
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase
    .from("chronicle_care_plans")
    .upsert({ chronicle_id: id, ...parsed.value }, { onConflict: "chronicle_id" });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The health and eating plan could not be saved.")));
  redirect(noticePath(back, "Health and eating plan saved. It is visible only to you."));
}

export async function addVetVisit(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#vet-schedule";
  const parsed = parseVetVisitForm(formData);
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase.from("vet_visits").insert({ chronicle_id: id, ...parsed.value });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The vet visit could not be added.")));
  redirect(noticePath(back, "Vet visit saved. It is visible only to you."));
}

export async function deleteVetVisit(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const visitId = String(formData.get("visit_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#vet-schedule";
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase.from("vet_visits").delete().eq("id", visitId).eq("chronicle_id", id);
  if (error) redirect(noticePath(back, "The vet visit could not be removed."));
  redirect(noticePath(back, "Vet visit removed."));
}

export async function addGroomingVisit(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#grooming";
  const parsed = parseGroomingVisitForm(formData);
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase.from("grooming_visits").insert({ chronicle_id: id, ...parsed.value });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The grooming visit could not be added.")));
  redirect(noticePath(back, "Grooming visit saved. It is visible only to you."));
}

export async function updateGroomingVisit(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const visitId = String(formData.get("visit_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#grooming";
  const parsed = parseGroomingVisitForm(formData);
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase
    .from("grooming_visits")
    .update(parsed.value)
    .eq("id", visitId)
    .eq("chronicle_id", id);
  if (error) redirect(noticePath(back, friendlyMessage(error, "The grooming visit could not be saved.")));
  redirect(noticePath(back, "Grooming visit updated. It is visible only to you."));
}

export async function deleteGroomingVisit(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const visitId = String(formData.get("visit_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#grooming";
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase.from("grooming_visits").delete().eq("id", visitId).eq("chronicle_id", id);
  if (error) redirect(noticePath(back, "The grooming visit could not be removed."));
  redirect(noticePath(back, "Grooming visit removed."));
}

export async function addWeight(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#weights";
  const parsed = parseWeightForm(formData);
  if (!parsed.ok) redirect(noticePath(back, parsed.message));
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase.from("chronicle_weights").insert({ chronicle_id: id, ...parsed.value });
  if (error) redirect(noticePath(back, friendlyMessage(error, "The weight could not be saved.")));
  redirect(noticePath(back, "Weight saved. It is visible only to you."));
}

export async function deleteWeight(formData: FormData) {
  const id = String(formData.get("chronicle_id") ?? "");
  const weightId = String(formData.get("weight_id") ?? "");
  const back = "/dashboard/chronicles/" + id + "#weights";
  const context = await editorContext(id);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { error } = await context.supabase.from("chronicle_weights").delete().eq("id", weightId).eq("chronicle_id", id);
  if (error) redirect(noticePath(back, "The weight could not be removed."));
  redirect(noticePath(back, "Weight removed."));
}
