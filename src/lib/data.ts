import { registryConfig, type ChroniclePrivacy, type ChronicleStatus, type DateKind, type MediaKind } from "@/lib/config";
import { filmPosterPath } from "@/lib/film-poster";
import { isPhotoMilestone } from "@/lib/keepsake/milestones";
import { chunk, thumbnailPath } from "@/lib/keepsake/thumbnail";
import { isKeepsakeLayout, isTrimSize, type ChroniclePhoto, type KeepsakePageDraft, type TrimSize } from "@/lib/keepsake/types";
import {
  emptyCarePlan,
  isShareToken,
  profileFields,
  profileFromRow,
  type CarePlan,
  type GroomingVisit,
  type ChronicleProfile,
  type VetVisit,
  type WeightEntry,
} from "@/lib/chronicle-extras";
import type { BrowseCard, ChronicleViewModel, ViewMedia } from "@/lib/view-model";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

type SupabaseServer = NonNullable<Awaited<ReturnType<typeof createClient>>>;

export type MediaRow = {
  id: string;
  kind: MediaKind;
  storage_path: string;
  caption: string | null;
  byte_size: number;
  duration_seconds: number | null;
  event_id: string | null;
  created_at?: string;
};

export type SectionRow = {
  id: string;
  title: string;
  body: string;
  position: number;
};

export type EventRow = {
  id: string;
  title: string;
  body: string | null;
  event_date: string;
  position: number;
};

export type PhotoRow = {
  id: string;
  storage_path: string;
  caption: string | null;
  taken_on: string | null;
  milestone: string | null;
  is_cover: boolean;
  position: number;
  width: number | null;
  height: number | null;
  byte_size?: number;
  created_at?: string;
};

export type HealthRow = {
  id: string;
  title: string;
  notes: string | null;
  record_date: string;
};

export type ChronicleRow = {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  status: ChronicleStatus;
  date_kind: DateKind;
  birth_date: string | null;
  passing_date: string | null;
  portrait_path: string | null;
  location: string | null;
  dedication: string | null;
  privacy: ChroniclePrivacy;
  created_at: string;
  chronicle_sections?: SectionRow[] | null;
  life_events?: EventRow[] | null;
  media?: MediaRow[] | null;
};

const chronicleColumns =
  "id, owner_id, name, slug, status, date_kind, birth_date, passing_date, portrait_path, location, dedication, privacy, created_at";

const cardColumns =
  "id, slug, name, status, date_kind, birth_date, passing_date, location, portrait_path, birth_month, birth_day";

export async function getSession() {
  const supabase = await createClient();
  if (!supabase) return { supabase: null, userId: null as string | null, email: null as string | null };
  try {
    const { data } = await supabase.auth.getClaims();
    const sub = data?.claims?.sub;
    const email = data?.claims?.email;
    return {
      supabase,
      userId: typeof sub === "string" ? sub : null,
      email: typeof email === "string" ? email : null,
    };
  } catch {
    return { supabase, userId: null, email: null };
  }
}

export async function getVerifiedUser() {
  const supabase = await createClient();
  if (!supabase) return { supabase: null, user: null };
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return { supabase, user: null };
  return { supabase, user: data.user };
}

function missingSchema(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = error.message ?? "";
  return error.code === "42P01" || error.code === "PGRST205" || error.code === "PGRST202" || /schema cache/i.test(message) || /does not exist/i.test(message);
}

async function signPaths(supabase: SupabaseServer, paths: string[], bucket: string = registryConfig.bucket) {
  const unique = [...new Set(paths.filter((path) => path.length > 0))];
  const signed = new Map<string, string>();
  // A Chronicle can hold hundreds of photographs plus thumbnails: sign in groups, four requests at a time.
  const batches = chunk(unique, 100);
  for (let index = 0; index < batches.length; index += 4) {
    await Promise.all(
      batches.slice(index, index + 4).map(async (batch) => {
        const { data, error } = await supabase.storage
          .from(bucket)
          .createSignedUrls(batch, registryConfig.signedUrlSeconds);
        if (error || !data) return;
        data.forEach((item, itemIndex) => {
          const path = item.path || batch[itemIndex];
          // A thumbnail that was never made comes back with an error and is simply left out.
          if (path && item.signedUrl && !item.error) signed.set(path, item.signedUrl);
        });
      }),
    );
  }
  // Visitors (anon) stopped being able to sign photographs of public Chronicles after a Supabase
  // Storage update on Dec 16, 2026 (signing answers "Object not found" although the visitor read
  // policy allows it). Every path passed here comes from a row this request was already allowed to
  // read (public Chronicle, the owner's own Chronicle, or a valid secret link), so the server signs
  // the missing ones with its service role. Nothing new becomes readable.
  const missing = unique.filter((path) => !signed.has(path));
  if (missing.length > 0) {
    const admin = createAdminClient();
    if (admin) {
      for (const batch of chunk(missing, 100)) {
        const { data, error } = await admin.storage.from(bucket).createSignedUrls(batch, registryConfig.signedUrlSeconds);
        if (error || !data) continue;
        data.forEach((item, itemIndex) => {
          const path = item.path || batch[itemIndex];
          if (path && item.signedUrl && !item.error) signed.set(path, item.signedUrl);
        });
      }
    }
  }
  return signed;
}

/** Signed URLs for the thumbnails of library photographs. A photograph with no thumbnail has no entry. */
function signThumbnails(supabase: SupabaseServer, photos: { storage_path: string }[]) {
  const paths = photos.flatMap((photo) => {
    const thumb = thumbnailPath(photo.storage_path);
    return thumb ? [thumb] : [];
  });
  return signPaths(supabase, paths, registryConfig.photoBucket);
}

function sortSections(rows: SectionRow[] | null | undefined) {
  return [...(rows ?? [])].sort((a, b) => a.position - b.position || a.title.localeCompare(b.title));
}

function sortEvents(rows: EventRow[] | null | undefined) {
  return [...(rows ?? [])].sort((a, b) => a.event_date.localeCompare(b.event_date) || a.position - b.position);
}

function sortMedia(rows: MediaRow[] | null | undefined) {
  return [...(rows ?? [])].sort((a, b) => (a.created_at ?? "").localeCompare(b.created_at ?? ""));
}

function sortPhotoRows(rows: PhotoRow[]) {
  return [...rows].sort((a, b) => {
    const aKey = a.taken_on ?? "9999-99-99";
    const bKey = b.taken_on ?? "9999-99-99";
    if (aKey !== bKey) return aKey.localeCompare(bKey);
    if (a.position !== b.position) return a.position - b.position;
    return (a.created_at ?? "").localeCompare(b.created_at ?? "");
  });
}

export function toChroniclePhotos(
  rows: PhotoRow[],
  signed: Map<string, string>,
  order: "timeline" | "library" = "timeline",
  thumbs: Map<string, string> = new Map(),
): ChroniclePhoto[] {
  const source = order === "timeline" ? sortPhotoRows(rows) : rows;
  return source.flatMap((row) => {
    const url = signed.get(row.storage_path);
    if (!url) return [];
    const thumbPath = thumbnailPath(row.storage_path);
    return [
      {
        id: row.id,
        url,
        // Small copy for grids. Null when none was made (photographs from before thumbnails); callers then use url.
        thumbUrl: (thumbPath ? thumbs.get(thumbPath) : null) ?? null,
        // Owner dashboard only: where a missing thumbnail should be written.
        missingThumb: order === "library" && thumbPath && !thumbs.has(thumbPath) ? { from: row.storage_path, to: thumbPath } : null,
        caption: row.caption,
        takenOn: row.taken_on,
        milestone: isPhotoMilestone(row.milestone) ? row.milestone : null,
        isCover: row.is_cover,
        position: row.position,
        width: row.width,
        height: row.height,
      },
    ];
  });
}

/** Signed poster URL for a film, or null when the film has no poster yet. */
function posterFor(item: { kind: MediaKind; storage_path: string }, posterSigned: Map<string, string>) {
  if (item.kind !== "video") return null;
  const poster = filmPosterPath(item.storage_path);
  return (poster && posterSigned.get(poster)) || null;
}

export async function toViewModel(
  supabase: SupabaseServer,
  chronicle: ChronicleRow,
  sections: SectionRow[],
  events: EventRow[],
  media: MediaRow[],
  photos: PhotoRow[] = [],
  profile: ChronicleProfile | null = null,
): Promise<ChronicleViewModel> {
  // A photograph moved up from the older Plates keeps its original record. Show it once, from the library.
  const libraryIds = new Set(photos.map((photo) => photo.id));
  media = media.filter((item) => !(item.kind === "photo" && !item.event_id && libraryIds.has(item.id)));
  const paths = media.map((item) => item.storage_path);
  if (chronicle.portrait_path) paths.push(chronicle.portrait_path);
  const posterPaths = media.flatMap((item) => {
    const poster = item.kind === "video" ? filmPosterPath(item.storage_path) : null;
    return poster ? [poster] : [];
  });
  const [signed, photoSigned, thumbSigned] = await Promise.all([
    signPaths(supabase, [...paths, ...posterPaths]),
    signPaths(
      supabase,
      photos.map((item) => item.storage_path),
      registryConfig.photoBucket,
    ),
    signThumbnails(supabase, photos),
  ]);
  const gallery: ViewMedia[] = media
    .map((item) => {
      const url = signed.get(item.storage_path);
      if (!url) return null;
      return {
        id: item.id,
        url,
        kind: item.kind,
        caption: item.caption,
        durationSeconds: item.duration_seconds,
        eventId: item.event_id,
        posterUrl: posterFor(item, signed),
      };
    })
    .filter((item) => item !== null) as ViewMedia[];
  const viewPhotos = toChroniclePhotos(photos, photoSigned, "timeline", thumbSigned);
  const cover = viewPhotos.find((photo) => photo.isCover) ?? null;

  return {
    name: chronicle.name,
    status: chronicle.status,
    dateKind: chronicle.date_kind,
    birthDate: chronicle.birth_date,
    passingDate: chronicle.passing_date,
    location: chronicle.location,
    dedication: chronicle.dedication,
    portraitUrl: (chronicle.portrait_path ? signed.get(chronicle.portrait_path) : null) ?? cover?.url ?? null,
    sections: sections.map((section) => ({
      id: section.id,
      title: section.title,
      body: section.body,
    })),
    events: events.map((event) => ({
      id: event.id,
      title: event.title,
      body: event.body,
      eventDate: event.event_date,
      media: gallery.filter((item) => item.eventId === event.id),
    })),
    gallery,
    photos: viewPhotos,
    profile,
  };
}

export async function loadChronicleBySlug(supabase: SupabaseServer, slug: string) {
  const { data, error } = await supabase
    .from("chronicles")
    .select(
      `${chronicleColumns}, chronicle_sections (id, title, body, position), life_events (id, title, body, event_date, position), media (id, kind, storage_path, caption, byte_size, duration_seconds, event_id, created_at)`,
    )
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return null;
  return data as ChronicleRow;
}

export async function loadPublicChronicle(supabase: SupabaseServer, slug: string) {
  const { data, error } = await supabase
    .from("chronicles")
    .select("name, status, date_kind, birth_date, passing_date, location, dedication, privacy")
    .eq("slug", slug)
    .eq("privacy", "public")
    .maybeSingle();
  if (error || !data) return null;
  return data as Pick<
    ChronicleRow,
    "name" | "status" | "date_kind" | "birth_date" | "passing_date" | "location" | "dedication" | "privacy"
  >;
}

type SharedPayload = {
  chronicle: Omit<ChronicleRow, "owner_id" | "chronicle_sections" | "life_events" | "media">;
  sections: SectionRow[];
  events: EventRow[];
  media: MediaRow[];
  photos?: PhotoRow[];
};

function asPhotoRows(value: unknown): PhotoRow[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Partial<PhotoRow>;
    if (typeof row.id !== "string" || typeof row.storage_path !== "string") return [];
    return [
      {
        id: row.id,
        storage_path: row.storage_path,
        caption: typeof row.caption === "string" ? row.caption : null,
        taken_on: typeof row.taken_on === "string" ? row.taken_on : null,
        milestone: typeof row.milestone === "string" ? row.milestone : null,
        is_cover: Boolean(row.is_cover),
        position: typeof row.position === "number" ? row.position : 0,
        width: typeof row.width === "number" ? row.width : null,
        height: typeof row.height === "number" ? row.height : null,
        byte_size: typeof row.byte_size === "number" ? row.byte_size : undefined,
        created_at: typeof row.created_at === "string" ? row.created_at : undefined,
      },
    ];
  });
}

function isSharedPayload(value: unknown): value is SharedPayload {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<SharedPayload>;
  return Boolean(record.chronicle && typeof record.chronicle.name === "string" && typeof record.chronicle.slug === "string");
}

export async function loadSharedChronicle(supabase: SupabaseServer, slug: string, token: string) {
  const { data, error } = await supabase.rpc("get_shared_chronicle", {
    p_slug: slug,
    p_token: token,
  });
  if (error || !isSharedPayload(data)) return null;
  const chronicle: ChronicleRow = {
    ...data.chronicle,
    owner_id: "",
    birth_date: data.chronicle.birth_date,
    passing_date: data.chronicle.passing_date,
  };
  return {
    chronicle,
    sections: data.sections ?? [],
    events: data.events ?? [],
    media: data.media ?? [],
    photos: asPhotoRows(data.photos),
  };
}

export async function loadChroniclePhotos(supabase: SupabaseServer, chronicleId: string) {
  const { data, error } = await supabase
    .from("chronicle_photos")
    .select("id, storage_path, caption, taken_on, milestone, is_cover, position, width, height, byte_size, created_at")
    .eq("chronicle_id", chronicleId)
    .order("position", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) {
    if (!missingSchema(error)) console.error(error.message);
    return { photos: [] as PhotoRow[], problem: missingSchema(error) ? ("missing" as const) : ("error" as const) };
  }
  return { photos: (data ?? []) as PhotoRow[], problem: null };
}

export type KeepsakeRecord = {
  id: string;
  title: string;
  yearsLabel: string;
  dedication: string;
  trimSize: TrimSize;
  notifyEmail: string;
  pages: KeepsakePageDraft[];
};

function mapKeepsake(data: {
  id?: string;
  title?: string;
  years_label?: string | null;
  dedication?: string | null;
  trim_size?: string;
  notify_email?: string | null;
  keepsake_pages?: {
    position: number;
    layout: string;
    keepsake_page_slots: { photo_id: string; slot: number }[] | null;
  }[] | null;
}): KeepsakeRecord {
  const rawPages = data.keepsake_pages ?? [];
  const pages = rawPages
    .slice()
    .sort((a, b) => a.position - b.position)
    .flatMap((page) => {
      if (!isKeepsakeLayout(page.layout)) return [];
      const photoIds = (page.keepsake_page_slots ?? [])
        .slice()
        .sort((a, b) => a.slot - b.slot)
        .map((slot) => slot.photo_id)
        .filter((id) => typeof id === "string");
      if (page.layout === "two_up" && photoIds.length !== 2) return [];
      if (page.layout !== "two_up" && photoIds.length !== 1) return [];
      return [{ layout: page.layout, photoIds }];
    });
  return {
    id: String(data.id ?? ""),
    title: String(data.title ?? ""),
    yearsLabel: typeof data.years_label === "string" ? data.years_label : "",
    dedication: typeof data.dedication === "string" ? data.dedication : "",
    trimSize: isTrimSize(String(data.trim_size)) ? (String(data.trim_size) as TrimSize) : "square_8",
    notifyEmail: typeof data.notify_email === "string" ? data.notify_email : "",
    pages,
  };
}

export async function loadKeepsakeBooks(supabase: SupabaseServer, chronicleId: string) {
  const { data, error } = await supabase
    .from("keepsake_books")
    .select("id, title, years_label, dedication, trim_size, notify_email, updated_at, keepsake_pages(id, position, layout, keepsake_page_slots(photo_id, slot))")
    .eq("chronicle_id", chronicleId)
    .order("updated_at", { ascending: false });
  if (error) {
    if (!missingSchema(error)) console.error(error.message);
    return { books: [] as KeepsakeRecord[], problem: missingSchema(error) ? ("missing" as const) : ("error" as const) };
  }
  return {
    books: ((data ?? []) as Parameters<typeof mapKeepsake>[0][]).map((row) => mapKeepsake(row)),
    problem: null,
  };
}

export async function loadOwnedChronicle(supabase: SupabaseServer, id: string) {
  const { data, error } = await supabase
    .from("chronicles")
    .select(
      `${chronicleColumns}, chronicle_sections (id, title, body, position), life_events (id, title, body, event_date, position), media (id, kind, storage_path, caption, byte_size, duration_seconds, event_id, created_at)`,
    )
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return null;
  const chronicle = data as ChronicleRow;
  const [{ data: tokenRow }, { data: health }, photoLoad] = await Promise.all([
    supabase.from("chronicle_share_tokens").select("token").eq("chronicle_id", id).maybeSingle(),
    supabase
      .from("health_records")
      .select("id, title, notes, record_date")
      .eq("chronicle_id", id)
      .order("record_date", { ascending: false }),
    loadChroniclePhotos(supabase, id),
  ]);
  const [signedPhotos, signedThumbs] = await Promise.all([
    signPaths(
      supabase,
      photoLoad.photos.map((photo) => photo.storage_path),
      registryConfig.photoBucket,
    ),
    signThumbnails(supabase, photoLoad.photos),
  ]);
  return {
    chronicle,
    sections: sortSections(chronicle.chronicle_sections),
    events: sortEvents(chronicle.life_events),
    media: sortMedia(chronicle.media),
    health: (health ?? []) as HealthRow[],
    shareToken: (tokenRow?.token as string | undefined) ?? null,
    photos: toChroniclePhotos(photoLoad.photos, signedPhotos, "library", signedThumbs),
    photoProblem: photoLoad.problem,
  };
}

/**
 * The main photo of each Chronicle, for cards and lists: an earlier portrait if one is set,
 * otherwise the library's cover photograph. Returns signed URLs keyed by Chronicle id.
 * A missing photo library table just means no cover photos.
 */
export async function mainPhotoUrls(
  supabase: SupabaseServer,
  rows: { id: string; portrait_path: string | null }[],
): Promise<Map<string, string>> {
  const urls = new Map<string, string>();
  const withPortrait = rows.filter((row) => row.portrait_path);
  const withoutPortrait = rows.filter((row) => !row.portrait_path);
  const [portraits, covers] = await Promise.all([
    signPaths(supabase, withPortrait.map((row) => row.portrait_path as string)),
    withoutPortrait.length > 0
      ? supabase
          .from("chronicle_photos")
          .select("chronicle_id, storage_path")
          .in("chronicle_id", withoutPortrait.map((row) => row.id))
          .eq("is_cover", true)
      : Promise.resolve({ data: [] as { chronicle_id: string; storage_path: string }[], error: null }),
  ]);
  for (const row of withPortrait) {
    const url = portraits.get(row.portrait_path as string);
    if (url) urls.set(row.id, url);
  }
  const coverRows = covers.error ? [] : (covers.data ?? []);
  // Cards show the cover small, so the thumbnail is used when there is one.
  const [signedCovers, signedCoverThumbs] = await Promise.all([
    signPaths(
      supabase,
      coverRows.map((row) => row.storage_path),
      registryConfig.photoBucket,
    ),
    signThumbnails(supabase, coverRows),
  ]);
  for (const row of coverRows) {
    const thumb = thumbnailPath(row.storage_path);
    const url = (thumb ? signedCoverThumbs.get(thumb) : null) ?? signedCovers.get(row.storage_path);
    if (url && !urls.has(row.chronicle_id)) urls.set(row.chronicle_id, url);
  }
  return urls;
}

export async function loadDashboard(supabase: SupabaseServer, userId: string) {
  const [{ data: chronicles }, { data: profile }] = await Promise.all([
    supabase
      .from("chronicles")
      .select("id, name, slug, status, privacy, updated_at, portrait_path, location")
      .eq("owner_id", userId)
      .order("updated_at", { ascending: false }),
    supabase.from("profiles").select("display_name").eq("id", userId).maybeSingle(),
  ]);
  const rows = chronicles ?? [];
  const mainPhotos = await mainPhotoUrls(
    supabase,
    rows.map((row) => ({ id: row.id as string, portrait_path: (row.portrait_path as string | null) ?? null })),
  );
  return {
    displayName: (profile?.display_name as string | null) ?? null,
    chronicles: rows.map((row) => ({
      id: row.id as string,
      name: row.name as string,
      slug: row.slug as string,
      status: row.status as ChronicleStatus,
      privacy: row.privacy as ChroniclePrivacy,
      updatedAt: row.updated_at as string,
      location: (row.location as string | null) ?? null,
      portraitUrl: mainPhotos.get(row.id as string) ?? null,
    })),
  };
}

type CardRow = {
  id: string;
  slug: string;
  name: string;
  status: ChronicleStatus;
  date_kind: DateKind;
  birth_date: string | null;
  passing_date: string | null;
  location: string | null;
  portrait_path: string | null;
};

async function cardsFrom(supabase: SupabaseServer, rows: CardRow[]) {
  const mainPhotos = await mainPhotoUrls(supabase, rows);
  return rows.map((row): BrowseCard => ({
    slug: row.slug,
    name: row.name,
    status: row.status,
    birthDate: row.birth_date,
    passingDate: row.passing_date,
    dateKind: row.date_kind,
    location: row.location,
    portraitUrl: mainPhotos.get(row.id) ?? null,
  }));
}

export async function loadBrowse(supabase: SupabaseServer, month: number) {
  const [recentResult, memoryResult, birthdayResult] = await Promise.all([
    supabase
      .from("chronicles")
      .select(cardColumns)
      .eq("privacy", "public")
      .order("created_at", { ascending: false })
      .limit(12),
    supabase
      .from("chronicles")
      .select(cardColumns)
      .eq("privacy", "public")
      .eq("status", "in_loving_memory")
      .order("passing_date", { ascending: false })
      .limit(12),
    supabase
      .from("chronicles")
      .select(cardColumns)
      .eq("privacy", "public")
      .eq("birth_month", month)
      .order("birth_day", { ascending: true })
      .limit(24),
  ]);

  const [recent, remembered, birthdays] = await Promise.all([
    cardsFrom(supabase, (recentResult.data ?? []) as CardRow[]),
    cardsFrom(supabase, (memoryResult.data ?? []) as CardRow[]),
    cardsFrom(supabase, (birthdayResult.data ?? []) as CardRow[]),
  ]);

  return { recent, remembered, birthdays, error: Boolean(recentResult.error || memoryResult.error || birthdayResult.error) };
}

export { signPaths, sortEvents, sortMedia, sortSections };


const profileColumns = profileFields.map((spec) => spec.column).join(", ");

/** The personality profile, readable by the owner and, for public Chronicles, by anyone (RLS). */
export async function loadChronicleProfile(supabase: SupabaseServer, chronicleId: string): Promise<ChronicleProfile | null> {
  const { data, error } = await supabase
    .from("chronicle_profiles")
    .select(profileColumns)
    .eq("chronicle_id", chronicleId)
    .maybeSingle();
  if (error) {
    if (!missingSchema(error)) console.error(error.message);
    return null;
  }
  return profileFromRow(data as Record<string, unknown> | null);
}

/** The personality profile on a secret link. The function checks the token; it returns no health data. */
export async function loadSharedProfile(supabase: SupabaseServer, slug: string, token: string): Promise<ChronicleProfile | null> {
  if (!isShareToken(token)) return null;
  const { data, error } = await supabase.rpc("get_shared_chronicle_profile", { p_slug: slug, p_token: token });
  if (error) {
    if (!missingSchema(error)) console.error(error.message);
    return null;
  }
  return profileFromRow(data as Record<string, unknown> | null);
}

/** Owner-only profile row for the editor (all fields, even when empty). */
export async function loadProfileForEditor(supabase: SupabaseServer, chronicleId: string) {
  const { data, error } = await supabase
    .from("chronicle_profiles")
    .select(profileColumns)
    .eq("chronicle_id", chronicleId)
    .maybeSingle();
  if (error) {
    if (!missingSchema(error)) console.error(error.message);
    return { profile: null, problem: missingSchema(error) ? ("missing" as const) : ("error" as const) };
  }
  return { profile: profileFromRow(data as Record<string, unknown> | null), problem: null };
}

type CareLoad<T> = { value: T; problem: "missing" | "error" | null };

function careProblem(error: { code?: string; message?: string } | null) {
  if (!error) return null;
  if (!missingSchema(error)) console.error(error.message);
  return missingSchema(error) ? ("missing" as const) : ("error" as const);
}

/** Private care records for the owner dashboard. RLS limits every table to the owner. */
export async function loadOwnerCare(supabase: SupabaseServer, chronicleId: string): Promise<{
  carePlan: CareLoad<CarePlan>;
  visits: CareLoad<VetVisit[]>;
  weights: CareLoad<WeightEntry[]>;
  grooming: CareLoad<GroomingVisit[]>;
}> {
  const [plan, visits, weights, grooming] = await Promise.all([
    supabase
      .from("chronicle_care_plans")
      .select("food, amount, meals_per_day, treats, avoid, notes")
      .eq("chronicle_id", chronicleId)
      .maybeSingle(),
    supabase
      .from("vet_visits")
      .select("id, visit_date, reason, clinic, notes")
      .eq("chronicle_id", chronicleId)
      .order("visit_date", { ascending: true }),
    supabase
      .from("chronicle_weights")
      .select("id, weigh_date, weight_kg, note")
      .eq("chronicle_id", chronicleId)
      .order("weigh_date", { ascending: false }),
    supabase
      .from("grooming_visits")
      .select("id, visit_date, groomer, location, services, notes")
      .eq("chronicle_id", chronicleId)
      .order("visit_date", { ascending: false }),
  ]);
  const planRow = plan.data as Record<string, unknown> | null;
  const text = (value: unknown) => (typeof value === "string" && value ? value : null);
  return {
    carePlan: {
      value: planRow
        ? {
            food: text(planRow.food),
            amount: text(planRow.amount),
            mealsPerDay: typeof planRow.meals_per_day === "number" ? planRow.meals_per_day : null,
            treats: text(planRow.treats),
            avoid: text(planRow.avoid),
            notes: text(planRow.notes),
          }
        : { ...emptyCarePlan },
      problem: careProblem(plan.error),
    },
    visits: {
      value: ((visits.data ?? []) as { id: string; visit_date: string; reason: string; clinic: string | null; notes: string | null }[]).map((row) => ({
        id: row.id,
        visitDate: row.visit_date,
        reason: row.reason,
        clinic: row.clinic,
        notes: row.notes,
      })),
      problem: careProblem(visits.error),
    },
    weights: {
      value: ((weights.data ?? []) as { id: string; weigh_date: string; weight_kg: number | string; note: string | null }[]).map((row) => ({
        id: row.id,
        weighDate: row.weigh_date,
        weightKg: Number(row.weight_kg),
        note: row.note,
      })),
      problem: careProblem(weights.error),
    },
    grooming: {
      value: (
        (grooming.data ?? []) as {
          id: string;
          visit_date: string;
          groomer: string | null;
          location: string | null;
          services: string;
          notes: string | null;
        }[]
      ).map((row) => ({
        id: row.id,
        visitDate: row.visit_date,
        groomer: row.groomer,
        location: row.location,
        services: row.services,
        notes: row.notes,
      })),
      problem: careProblem(grooming.error),
    },
  };
}

export type ChroniclePreview = {
  name: string;
  status: ChronicleStatus;
  dateKind: DateKind;
  birthDate: string | null;
  passingDate: string | null;
  /** Signed URL of the main photo, or null for the text card. */
  photoUrl: string | null;
};

/**
 * What a link preview may show: name, dates, and the main photo. Public Chronicles load for
 * anyone; secret-link Chronicles only with a matching token. Never health or care data.
 */
export async function loadChroniclePreview(
  supabase: SupabaseServer,
  slug: string,
  token?: string | null,
): Promise<ChroniclePreview | null> {
  const { data } = await supabase
    .from("chronicles")
    .select("id, name, status, date_kind, birth_date, passing_date, portrait_path")
    .eq("slug", slug)
    .eq("privacy", "public")
    .maybeSingle();
  if (data) {
    const row = data as Pick<ChronicleRow, "id" | "name" | "status" | "date_kind" | "birth_date" | "passing_date" | "portrait_path">;
    const urls = await mainPhotoUrls(supabase, [{ id: row.id, portrait_path: row.portrait_path }]);
    return {
      name: row.name,
      status: row.status,
      dateKind: row.date_kind,
      birthDate: row.birth_date,
      passingDate: row.passing_date,
      photoUrl: urls.get(row.id) ?? null,
    };
  }
  if (!isShareToken(token)) return null;
  const shared = await loadSharedChronicle(supabase, slug, token);
  if (!shared) return null;
  let photoUrl: string | null = null;
  if (shared.chronicle.portrait_path) {
    photoUrl = (await signPaths(supabase, [shared.chronicle.portrait_path])).get(shared.chronicle.portrait_path) ?? null;
  }
  if (!photoUrl) {
    const cover = shared.photos.find((photo) => photo.is_cover);
    if (cover) {
      photoUrl = (await signPaths(supabase, [cover.storage_path], registryConfig.photoBucket)).get(cover.storage_path) ?? null;
    }
  }
  return {
    name: shared.chronicle.name,
    status: shared.chronicle.status,
    dateKind: shared.chronicle.date_kind,
    birthDate: shared.chronicle.birth_date,
    passingDate: shared.chronicle.passing_date,
    photoUrl,
  };
}
