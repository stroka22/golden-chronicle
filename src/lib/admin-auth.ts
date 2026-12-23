import { notFound, redirect } from "next/navigation";
import { getVerifiedUser } from "@/lib/data";

/**
 * Private admin access for Golden Chronicle. The allow-list lives in the server-only ADMIN_EMAILS
 * environment variable (comma-separated). When it is unset, nobody is an admin.
 */

export function parseAdminEmails(raw: string | null | undefined): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  for (const part of raw.split(/[,;\s]+/)) {
    const email = part.trim().toLowerCase();
    if (email.includes("@")) seen.add(email);
  }
  return [...seen];
}

export function isAdminEmail(email: string | null | undefined, raw: string | null | undefined = process.env.ADMIN_EMAILS): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  return parseAdminEmails(raw).includes(normalized);
}

export type AdminGate =
  | { kind: "signed-out" }
  | { kind: "forbidden" }
  | { kind: "admin"; email: string };

/** Pure decision used by the page and the export route, so both enforce the same rule. */
export function decideAdminAccess(user: { email?: string | null } | null, raw: string | null | undefined = process.env.ADMIN_EMAILS): AdminGate {
  if (!user) return { kind: "signed-out" };
  if (!isAdminEmail(user.email, raw)) return { kind: "forbidden" };
  return { kind: "admin", email: (user.email ?? "").trim().toLowerCase() };
}

/** Checks the signed-in Supabase user (verified with the auth server, not just the cookie claims). */
export async function checkAdmin(): Promise<AdminGate> {
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) return { kind: "signed-out" };
  return decideAdminAccess({ email: user.email ?? null });
}

/** For pages: signed-out visitors go to sign in; signed-in non-admins get the ordinary 404. */
export async function requireAdminPage(): Promise<{ email: string }> {
  const gate = await checkAdmin();
  if (gate.kind === "signed-out") redirect("/login?next=/admin");
  if (gate.kind === "forbidden") notFound();
  return { email: gate.email };
}
