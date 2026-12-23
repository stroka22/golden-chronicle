import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Read-only data for the private /admin client directory: every Chronicle with its owner's contact
 * details, photo and film counts, and every recorded purchase. Pure helpers (stats, filters, CSV)
 * live here too so they can be unit tested without a database.
 */

export type ChroniclePrivacy = "private" | "link" | "public";

export type AdminChronicleRow = {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  status: string;
  dateKind: string;
  birthDate: string | null;
  passingDate: string | null;
  location: string | null;
  privacy: ChroniclePrivacy;
  createdAt: string;
  updatedAt: string;
  ownerName: string | null;
  ownerEmail: string | null;
  ownerJoinedAt: string | null;
  photos: number;
  films: number;
  digitalPurchased: number;
  giftsRedeemed: number;
  hardcoverOrders: number;
  spentCents: number;
};

export type PurchaseType = "digital" | "gift" | "hardcover";

export type AdminPurchaseRow = {
  id: string;
  type: PurchaseType;
  date: string;
  amountCents: number;
  currency: string;
  status: string;
  details: string;
  chronicleId: string | null;
  chronicleName: string | null;
  buyerName: string | null;
  buyerEmail: string | null;
  stripeSessionId: string | null;
};

export type AdminSummary = {
  totalChronicles: number;
  publicChronicles: number;
  unlistedChronicles: number;
  privateChronicles: number;
  uniqueOwners: number;
  digitalSold: number;
  giftsSold: number;
  hardcoverOrders: number;
  revenueCents: number;
};

export type AdminClientsData = {
  chronicles: AdminChronicleRow[];
  purchases: AdminPurchaseRow[];
  summary: AdminSummary;
};

type ChronicleRecord = {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  status: string;
  date_kind: string;
  birth_date: string | null;
  passing_date: string | null;
  location: string | null;
  privacy: string;
  created_at: string;
  updated_at: string;
};

type ProfileRecord = { id: string; display_name: string | null; created_at: string };
type PhotoRecord = { chronicle_id: string };
type MediaRecord = { chronicle_id: string; kind: string };
type DigitalPurchaseRecord = {
  id: string;
  chronicle_id: string;
  user_id: string;
  product: string;
  status: string;
  amount_cents: number;
  currency: string;
  stripe_checkout_session_id: string | null;
  paid_at: string | null;
  created_at: string;
};
type DigitalGiftRecord = {
  id: string;
  buyer_user_id: string | null;
  buyer_email: string | null;
  product: string;
  amount_cents: number;
  currency: string;
  stripe_checkout_session_id: string | null;
  paid_at: string | null;
  redeemed_chronicle_id: string | null;
  redeemed_at: string | null;
  created_at: string;
};
type HardcoverOrderRecord = {
  id: string;
  chronicle_id: string;
  user_id: string;
  size: string;
  page_count: number;
  quantity: number | null;
  total_cents: number;
  currency: string;
  status: string;
  fulfillment_status: string;
  ship_name: string | null;
  email: string | null;
  stripe_checkout_session_id: string | null;
  paid_at: string | null;
  created_at: string;
};

export type AdminSourceRows = {
  chronicles: ChronicleRecord[];
  profiles: ProfileRecord[];
  users: { id: string; email: string | null; createdAt: string | null }[];
  chroniclePhotos: PhotoRecord[];
  media: MediaRecord[];
  digitalPurchases: DigitalPurchaseRecord[];
  digitalGifts: DigitalGiftRecord[];
  hardcoverOrders: HardcoverOrderRecord[];
};

function privacyOf(value: string): ChroniclePrivacy {
  return value === "public" || value === "link" ? value : "private";
}

function countBy<T>(rows: T[], key: (row: T) => string | null | undefined, keep: (row: T) => boolean = () => true) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    if (!keep(row)) continue;
    const k = key(row);
    if (!k) continue;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return counts;
}

const sizeLabel: Record<string, string> = { "8x8": '8" × 8"', "10x10": '10" × 10"' };

/** Joins the raw table rows into directory rows, purchase rows and summary stats. */
export function buildAdminClients(src: AdminSourceRows): AdminClientsData {
  const profiles = new Map(src.profiles.map((p) => [p.id, p]));
  const users = new Map(src.users.map((u) => [u.id, u]));
  const names = new Map(src.chronicles.map((c) => [c.id, c.name]));

  const galleryPhotos = countBy(src.chroniclePhotos, (p) => p.chronicle_id);
  const mediaPhotos = countBy(src.media, (m) => m.chronicle_id, (m) => m.kind === "photo");
  const films = countBy(src.media, (m) => m.chronicle_id, (m) => m.kind === "video");
  const paidDigital = src.digitalPurchases.filter((p) => p.status === "paid");
  const digitalByChronicle = countBy(paidDigital, (p) => p.chronicle_id);
  const redeemedGifts = src.digitalGifts.filter((g) => g.paid_at && g.redeemed_chronicle_id);
  const giftsByChronicle = countBy(redeemedGifts, (g) => g.redeemed_chronicle_id);
  const paidHardcover = src.hardcoverOrders.filter((o) => o.status === "paid");
  const hardcoverByChronicle = countBy(paidHardcover, (o) => o.chronicle_id);

  const spent = new Map<string, number>();
  const addSpent = (chronicleId: string | null, cents: number) => {
    if (!chronicleId) return;
    spent.set(chronicleId, (spent.get(chronicleId) ?? 0) + cents);
  };
  for (const p of paidDigital) addSpent(p.chronicle_id, p.amount_cents);
  for (const g of redeemedGifts) addSpent(g.redeemed_chronicle_id, g.amount_cents);
  for (const o of paidHardcover) addSpent(o.chronicle_id, o.total_cents);

  const chronicles: AdminChronicleRow[] = [...src.chronicles]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map((c) => {
      const profile = profiles.get(c.owner_id);
      const user = users.get(c.owner_id);
      return {
        id: c.id,
        ownerId: c.owner_id,
        name: c.name,
        slug: c.slug,
        status: c.status,
        dateKind: c.date_kind,
        birthDate: c.birth_date,
        passingDate: c.passing_date,
        location: c.location,
        privacy: privacyOf(c.privacy),
        createdAt: c.created_at,
        updatedAt: c.updated_at,
        ownerName: profile?.display_name ?? null,
        ownerEmail: user?.email ?? null,
        ownerJoinedAt: user?.createdAt ?? profile?.created_at ?? null,
        photos: (galleryPhotos.get(c.id) ?? 0) + (mediaPhotos.get(c.id) ?? 0),
        films: films.get(c.id) ?? 0,
        digitalPurchased: digitalByChronicle.get(c.id) ?? 0,
        giftsRedeemed: giftsByChronicle.get(c.id) ?? 0,
        hardcoverOrders: hardcoverByChronicle.get(c.id) ?? 0,
        spentCents: spent.get(c.id) ?? 0,
      };
    });

  const purchases: AdminPurchaseRow[] = [
    ...src.digitalPurchases.map((p): AdminPurchaseRow => ({
      id: p.id,
      type: "digital",
      date: p.paid_at ?? p.created_at,
      amountCents: p.amount_cents,
      currency: p.currency,
      status: p.status,
      details: "Digital Edition",
      chronicleId: p.chronicle_id,
      chronicleName: names.get(p.chronicle_id) ?? null,
      buyerName: profiles.get(p.user_id)?.display_name ?? null,
      buyerEmail: users.get(p.user_id)?.email ?? null,
      stripeSessionId: p.stripe_checkout_session_id,
    })),
    ...src.digitalGifts
      .filter((g) => g.paid_at)
      .map((g): AdminPurchaseRow => ({
        id: g.id,
        type: "gift",
        date: g.paid_at ?? g.created_at,
        amountCents: g.amount_cents,
        currency: g.currency,
        status: g.redeemed_at ? "redeemed" : "paid",
        details: g.redeemed_at ? "Digital Edition gift (redeemed)" : "Digital Edition gift (not redeemed yet)",
        chronicleId: g.redeemed_chronicle_id,
        chronicleName: g.redeemed_chronicle_id ? names.get(g.redeemed_chronicle_id) ?? null : null,
        buyerName: g.buyer_user_id ? profiles.get(g.buyer_user_id)?.display_name ?? null : null,
        buyerEmail: g.buyer_email ?? (g.buyer_user_id ? users.get(g.buyer_user_id)?.email ?? null : null),
        stripeSessionId: g.stripe_checkout_session_id,
      })),
    ...src.hardcoverOrders.map((o): AdminPurchaseRow => {
      const copies = o.quantity ?? 1;
      return {
        id: o.id,
        type: "hardcover",
        date: o.paid_at ?? o.created_at,
        amountCents: o.total_cents,
        currency: o.currency,
        status: o.status,
        details: `Hardbound book ${sizeLabel[o.size] ?? o.size}, ${o.page_count} pages, ${copies} ${copies === 1 ? "copy" : "copies"} · ${o.fulfillment_status.replace(/_/g, " ")}`,
        chronicleId: o.chronicle_id,
        chronicleName: names.get(o.chronicle_id) ?? null,
        buyerName: o.ship_name ?? profiles.get(o.user_id)?.display_name ?? null,
        buyerEmail: o.email ?? users.get(o.user_id)?.email ?? null,
        stripeSessionId: o.stripe_checkout_session_id,
      };
    }),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return { chronicles, purchases, summary: summarizeAdminClients(chronicles, purchases, src.digitalGifts.filter((g) => g.paid_at).length) };
}

export function summarizeAdminClients(
  chronicles: AdminChronicleRow[],
  purchases: AdminPurchaseRow[],
  paidGifts = purchases.filter((p) => p.type === "gift").length,
): AdminSummary {
  const completed = purchases.filter((p) => p.status !== "refunded");
  return {
    totalChronicles: chronicles.length,
    publicChronicles: chronicles.filter((c) => c.privacy === "public").length,
    unlistedChronicles: chronicles.filter((c) => c.privacy === "link").length,
    privateChronicles: chronicles.filter((c) => c.privacy === "private").length,
    uniqueOwners: new Set(chronicles.map((c) => c.ownerId)).size,
    digitalSold: completed.filter((p) => p.type === "digital").length,
    giftsSold: paidGifts,
    hardcoverOrders: completed.filter((p) => p.type === "hardcover").length,
    revenueCents: completed.reduce((sum, p) => sum + p.amountCents, 0),
  };
}

export function chronicleHasPurchase(c: AdminChronicleRow) {
  return c.digitalPurchased + c.giftsRedeemed + c.hardcoverOrders > 0;
}

export type AdminFilter = "all" | "public" | "unlisted" | "private" | "purchased";

export function filterAdminChronicles(rows: AdminChronicleRow[], query: string, filter: AdminFilter): AdminChronicleRow[] {
  const q = query.trim().toLowerCase();
  return rows.filter((c) => {
    if (filter === "public" && c.privacy !== "public") return false;
    if (filter === "unlisted" && c.privacy !== "link") return false;
    if (filter === "private" && c.privacy !== "private") return false;
    if (filter === "purchased" && !chronicleHasPurchase(c)) return false;
    if (!q) return true;
    const haystack = [c.name, c.slug, c.ownerName, c.ownerEmail, c.location, c.id].filter(Boolean).join(" ").toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

/** Escapes one CSV field and neutralizes spreadsheet formula injection. */
export function csvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  let text = String(value);
  if (typeof value === "string" && /^[\s]*[=+\-@]/.test(text)) text = "'" + text;
  if (typeof value === "string" && /^[\t\r]/.test(text)) text = "'" + text;
  if (/[",\r\n]/.test(text) || text !== text.trim()) return '"' + text.replace(/"/g, '""') + '"';
  return text;
}

export function toCsv(rows: (string | number | null | undefined)[][]): string {
  // UTF-8 BOM so Excel opens names and accents correctly.
  return "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
}

export function formatMoney(cents: number, currency = "usd") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
}

const easternDate = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" });

/** YYYY-MM-DD in Eastern time. */
export function easternDay(iso: string | Date) {
  return easternDate.format(typeof iso === "string" ? new Date(iso) : iso);
}

export const privacyLabel: Record<ChroniclePrivacy, string> = { public: "Public", link: "Unlisted", private: "Private" };

export function statusLabel(status: string) {
  return status === "in_loving_memory" ? "In loving memory" : status === "living" ? "Living" : status;
}

export function birthLabel(c: Pick<AdminChronicleRow, "birthDate" | "dateKind">) {
  if (!c.birthDate) return "";
  return c.dateKind === "adoption" ? `${c.birthDate} (gotcha)` : `${c.birthDate} (birth)`;
}

export function clientsCsv(rows: AdminChronicleRow[], siteUrl = "https://www.goldenchronicle.com"): string {
  return toCsv([
    [
      "Chronicle ID", "Created At", "Golden Name", "URL / Slug", "Status", "Privacy", "Birth / Gotcha Date", "Passing Date",
      "Location", "Owner Name", "Owner Email", "Photos", "Films", "Digital Purchased", "Gifts Redeemed", "Hardcover Orders",
      "Spent (USD)", "Last Updated",
    ],
    ...rows.map((c) => [
      c.id, easternDay(c.createdAt), c.name, `${siteUrl}/registry/${c.slug}`, statusLabel(c.status), privacyLabel[c.privacy],
      birthLabel(c), c.passingDate, c.location, c.ownerName, c.ownerEmail, c.photos, c.films, c.digitalPurchased,
      c.giftsRedeemed, c.hardcoverOrders, (c.spentCents / 100).toFixed(2), easternDay(c.updatedAt),
    ]),
  ]);
}

export function clientsCsvFilename(now: Date = new Date()) {
  return `golden-chronicle-clients-${easternDay(now)}.csv`;
}

async function allRows<T>(admin: SupabaseClient, table: string, columns: string): Promise<T[]> {
  const out: T[] = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await admin.from(table).select(columns).range(from, from + page - 1);
    if (error) throw new Error(`Could not read ${table}: ${error.message}`);
    const rows = (data ?? []) as T[];
    out.push(...rows);
    if (rows.length < page) return out;
  }
}

async function allUsers(admin: SupabaseClient) {
  const users: AdminSourceRows["users"] = [];
  const perPage = 1000;
  for (let page = 1; ; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage });
    if (error) throw new Error(`Could not read users: ${error.message}`);
    for (const u of data.users) users.push({ id: u.id, email: u.email ?? null, createdAt: u.created_at ?? null });
    if (data.users.length < perPage) return users;
  }
}

/** Loads everything the directory shows, using the service-role client. Read-only. */
export async function loadAdminClients(admin: SupabaseClient): Promise<AdminClientsData> {
  const [chronicles, profiles, users, chroniclePhotos, media, digitalPurchases, digitalGifts, hardcoverOrders] = await Promise.all([
    allRows<ChronicleRecord>(admin, "chronicles", "id, owner_id, name, slug, status, date_kind, birth_date, passing_date, location, privacy, created_at, updated_at"),
    allRows<ProfileRecord>(admin, "profiles", "id, display_name, created_at"),
    allUsers(admin),
    allRows<PhotoRecord>(admin, "chronicle_photos", "chronicle_id"),
    allRows<MediaRecord>(admin, "media", "chronicle_id, kind"),
    allRows<DigitalPurchaseRecord>(admin, "digital_purchases", "id, chronicle_id, user_id, product, status, amount_cents, currency, stripe_checkout_session_id, paid_at, created_at"),
    allRows<DigitalGiftRecord>(admin, "digital_gifts", "id, buyer_user_id, buyer_email, product, amount_cents, currency, stripe_checkout_session_id, paid_at, redeemed_chronicle_id, redeemed_at, created_at"),
    allRows<HardcoverOrderRecord>(admin, "hardcover_orders", "id, chronicle_id, user_id, size, page_count, quantity, total_cents, currency, status, fulfillment_status, ship_name, email, stripe_checkout_session_id, paid_at, created_at"),
  ]);
  return buildAdminClients({ chronicles, profiles, users, chroniclePhotos, media, digitalPurchases, digitalGifts, hardcoverOrders });
}
