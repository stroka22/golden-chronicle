"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { registryConfig } from "@/lib/config";
import { parseChronicleForm, parseTitledBody } from "@/lib/chronicle-form";
import { requestOrigin } from "@/lib/http";
import { checkMediaMetadata, type MediaRegistration } from "@/lib/media-file";
import { relocateChroniclePhotos } from "@/lib/keepsake/relocate";
import { storagePath } from "@/lib/media-path";
import { isValidSlug, randomSlugSuffix, slugify } from "@/lib/slug";
import { getVerifiedUser } from "@/lib/data";

function noticePath(path: string, message: string) {
  const [pathname, hash] = path.split("#");
  const separator = pathname.includes("?") ? "&" : "?";
  return `${pathname}${separator}notice=${encodeURIComponent(message)}${hash ? `#${hash}` : ""}`;
}

function friendlyMessage(error: { code?: string; message?: string } | null, fallback: string) {
  const message = error?.message ?? "";
  if (message.includes("photo cap")) return "This Chronicle already holds 100 photographs.";
  if (message.includes("video cap")) return "This Chronicle already holds 10 films.";
  if (message.includes("section cap")) return "This Chronicle already holds 40 chapters.";
  if (message.includes("event cap")) return "This Chronicle already holds 300 milestones.";
  if (message.includes("health cap")) return "This health history already holds 300 records.";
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

  if (parsed.value.privacy !== context.chronicle.privacy) {
    const relocation = await relocateMedia(context, parsed.value.privacy, context.shareToken);
    if (relocation) redirect(noticePath(back, relocation));
    const photoMove = await relocateChroniclePhotos(context.supabase, {
      ownerId: context.user.id,
      chronicleId: context.chronicle.id,
      privacy: parsed.value.privacy,
      shareToken: context.shareToken,
    });
    if (photoMove) redirect(noticePath(back, photoMove));
  }

  const { error } = await context.supabase
    .from("chronicles")
    .update({
      name: parsed.value.name,
      slug: parsed.value.slug,
      status: parsed.value.status,
      date_kind: parsed.value.dateKind,
      birth_date: parsed.value.birthDate,
      passing_date: parsed.value.passingDate,
      location: parsed.value.location,
      dedication: parsed.value.dedication,
      privacy: parsed.value.privacy,
    })
    .eq("id", id);

  if (error) redirect(noticePath(back, friendlyMessage(error, "The Chronicle could not be saved.")));
  revalidatePath("/dashboard");
  revalidatePath("/registry");
  revalidatePath(`/registry/${context.chronicle.slug}`);
  revalidatePath(`/registry/${parsed.value.slug}`);
  redirect(noticePath(back, "Saved."));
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
    await context.supabase.storage.from(registryConfig.bucket).remove(paths);
  }
  const { data: library, error: libraryError } = await context.supabase
    .from("chronicle_photos")
    .select("storage_path")
    .eq("chronicle_id", id);
  if (!libraryError) {
    const photoPaths = (library ?? []).map((item) => item.storage_path as string);
    if (photoPaths.length > 0) {
      await context.supabase.storage.from(registryConfig.photoBucket).remove(photoPaths);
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

export async function updateMedia(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const mediaId = String(formData.get("media_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#plates`;
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const captionRaw = String(formData.get("caption") ?? "").trim().replace(/\s+/g, " ");
  if (captionRaw.length > registryConfig.maxCaptionChars) redirect(noticePath(back, "That caption is too long."));
  const eventId = String(formData.get("event_id") ?? "");
  const { error } = await context.supabase
    .from("media")
    .update({ caption: captionRaw || null, event_id: eventId || null })
    .eq("id", mediaId)
    .eq("chronicle_id", chronicleId);
  if (error) redirect(noticePath(back, "The plate could not be saved."));
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Plate saved."));
}

export async function deleteMedia(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const mediaId = String(formData.get("media_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#plates`;
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  const { data } = await context.supabase
    .from("media")
    .select("storage_path")
    .eq("id", mediaId)
    .eq("chronicle_id", chronicleId)
    .maybeSingle();
  if (!data) redirect(noticePath(back, "That plate is already gone."));
  await context.supabase.storage.from(registryConfig.bucket).remove([data.storage_path]);
  await context.supabase.from("media").delete().eq("id", mediaId).eq("chronicle_id", chronicleId);
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Plate removed."));
}

export async function setPortrait(formData: FormData) {
  const chronicleId = String(formData.get("chronicle_id") ?? "");
  const mediaId = String(formData.get("media_id") ?? "");
  const back = `/dashboard/chronicles/${chronicleId}#plates`;
  const context = await editorContext(chronicleId);
  if (!context.ok) redirect(noticePath("/dashboard", context.message));
  if (!mediaId) {
    await context.supabase.from("chronicles").update({ portrait_path: null }).eq("id", chronicleId);
    redirect(noticePath(back, "Portrait cleared."));
  }
  const { data } = await context.supabase
    .from("media")
    .select("storage_path, kind")
    .eq("id", mediaId)
    .eq("chronicle_id", chronicleId)
    .maybeSingle();
  if (!data || data.kind !== "photo") redirect(noticePath(back, "Choose a photograph for the portrait."));
  await context.supabase.from("chronicles").update({ portrait_path: data.storage_path }).eq("id", chronicleId);
  revalidatePath(`/registry/${context.chronicle.slug}`);
  redirect(noticePath(back, "Portrait set."));
}

export async function sendMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const next = String(formData.get("next") ?? "/dashboard");
  const back = `/login?next=${encodeURIComponent(next.startsWith("/") ? next : "/dashboard")}`;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320) {
    redirect(noticePath(back, "Enter the email address you want to use."));
  }
  const { supabase } = await getVerifiedUser();
  if (!supabase) redirect(noticePath("/login", "The registry is not connected yet."));
  const origin = await requestOrigin();
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  const redirectTo = `${origin}/auth/confirm?next=${encodeURIComponent(safeNext)}`;
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: redirectTo,
      shouldCreateUser: true,
    },
  });
  if (error) {
    console.error(error.message);
    redirect(noticePath(back, "The sign-in link could not be sent. Wait a moment and try again."));
  }
  redirect(noticePath("/login", "Check your email for a sign-in link. It opens your desk and, if you are new, begins your place in the registry."));
}
