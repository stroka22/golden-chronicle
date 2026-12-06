import { registryConfig, type ChroniclePrivacy, type ChronicleStatus, type DateKind, type MediaKind } from "@/lib/config";
import type { BrowseCard, ChronicleViewModel, ViewMedia } from "@/lib/view-model";
import { createClient } from "@/lib/supabase/server";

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
  "slug, name, status, date_kind, birth_date, passing_date, location, portrait_path, birth_month, birth_day";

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

async function signPaths(supabase: SupabaseServer, paths: string[]) {
  const unique = [...new Set(paths.filter((path) => path.length > 0))];
  const signed = new Map<string, string>();
  for (let index = 0; index < unique.length; index += 40) {
    const batch = unique.slice(index, index + 40);
    const { data, error } = await supabase.storage
      .from(registryConfig.bucket)
      .createSignedUrls(batch, registryConfig.signedUrlSeconds);
    if (error || !data) continue;
    data.forEach((item, itemIndex) => {
      const path = item.path || batch[itemIndex];
      if (path && item.signedUrl && !item.error) signed.set(path, item.signedUrl);
    });
  }
  return signed;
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

export async function toViewModel(
  supabase: SupabaseServer,
  chronicle: ChronicleRow,
  sections: SectionRow[],
  events: EventRow[],
  media: MediaRow[],
): Promise<ChronicleViewModel> {
  const paths = media.map((item) => item.storage_path);
  if (chronicle.portrait_path) paths.push(chronicle.portrait_path);
  const signed = await signPaths(supabase, paths);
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
      };
    })
    .filter((item): item is ViewMedia => item !== null);

  return {
    name: chronicle.name,
    status: chronicle.status,
    dateKind: chronicle.date_kind,
    birthDate: chronicle.birth_date,
    passingDate: chronicle.passing_date,
    location: chronicle.location,
    dedication: chronicle.dedication,
    portraitUrl: chronicle.portrait_path ? signed.get(chronicle.portrait_path) ?? null : null,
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
};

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
  const [{ data: tokenRow }, { data: health }] = await Promise.all([
    supabase.from("chronicle_share_tokens").select("token").eq("chronicle_id", id).maybeSingle(),
    supabase
      .from("health_records")
      .select("id, title, notes, record_date")
      .eq("chronicle_id", id)
      .order("record_date", { ascending: false }),
  ]);
  return {
    chronicle,
    sections: sortSections(chronicle.chronicle_sections),
    events: sortEvents(chronicle.life_events),
    media: sortMedia(chronicle.media),
    health: (health ?? []) as HealthRow[],
    shareToken: (tokenRow?.token as string | undefined) ?? null,
  };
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
  const signed = await signPaths(
    supabase,
    rows.map((row) => row.portrait_path).filter((path): path is string => Boolean(path)),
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
      portraitUrl: row.portrait_path ? signed.get(row.portrait_path as string) ?? null : null,
    })),
  };
}

type CardRow = {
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
  const signed = await signPaths(
    supabase,
    rows.map((row) => row.portrait_path).filter((path): path is string => Boolean(path)),
  );
  return rows.map((row): BrowseCard => ({
    slug: row.slug,
    name: row.name,
    status: row.status,
    birthDate: row.birth_date,
    passingDate: row.passing_date,
    dateKind: row.date_kind,
    location: row.location,
    portraitUrl: row.portrait_path ? signed.get(row.portrait_path) ?? null : null,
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
