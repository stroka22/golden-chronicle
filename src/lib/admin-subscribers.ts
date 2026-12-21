import type { SupabaseClient } from "@supabase/supabase-js";
import { easternDay, toCsv } from "@/lib/admin-clients";

export type AdminSubscriber = {
  id: string;
  email: string;
  goldenName: string | null;
  sourcePath: string | null;
  status: "active" | "unsubscribed";
  subscribedAt: string;
  unsubscribedAt: string | null;
  welcomeSentAt: string | null;
};

export type AdminSubscribersData =
  | { available: true; rows: AdminSubscriber[]; active: number; unsubscribed: number }
  | { available: false; reason: "missing" | "error" };

/** Read-only list of newsletter sign-ups for the private /admin page. */
export async function loadAdminSubscribers(admin: SupabaseClient): Promise<AdminSubscribersData> {
  const rows: AdminSubscriber[] = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await admin
      .from("email_subscribers")
      .select("id, email, golden_name, source_path, status, subscribed_at, unsubscribed_at, welcome_sent_at")
      .order("subscribed_at", { ascending: false })
      .range(from, from + page - 1);
    if (error) {
      const missing = error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message ?? "");
      return { available: false, reason: missing ? "missing" : "error" };
    }
    for (const r of data ?? []) {
      rows.push({
        id: r.id,
        email: r.email,
        goldenName: r.golden_name,
        sourcePath: r.source_path,
        status: r.status === "unsubscribed" ? "unsubscribed" : "active",
        subscribedAt: r.subscribed_at,
        unsubscribedAt: r.unsubscribed_at,
        welcomeSentAt: r.welcome_sent_at,
      });
    }
    if ((data ?? []).length < page) break;
  }
  return {
    available: true,
    rows,
    active: rows.filter((r) => r.status === "active").length,
    unsubscribed: rows.filter((r) => r.status === "unsubscribed").length,
  };
}

export function subscribersCsv(rows: AdminSubscriber[]): string {
  return toCsv([
    ["Email", "Golden's Name", "Status", "Signed Up", "Unsubscribed", "Source Page", "Welcome Email Sent"],
    ...rows.map((r) => [
      r.email,
      r.goldenName,
      r.status === "active" ? "Active" : "Unsubscribed",
      easternDay(r.subscribedAt),
      r.unsubscribedAt ? easternDay(r.unsubscribedAt) : "",
      r.sourcePath,
      r.welcomeSentAt ? easternDay(r.welcomeSentAt) : "",
    ]),
  ]);
}

export function subscribersCsvFilename(now: Date = new Date()) {
  return `golden-chronicle-subscribers-${easternDay(now)}.csv`;
}
