/** Who may see /dashboard/print-orders: emails in HARDCOVER_ADMIN_EMAILS (comma-separated). Nobody when unset. */
export function isHardcoverAdmin(email: string | null | undefined, env: Record<string, string | undefined> = process.env) {
  if (!email) return false;
  const allowed = (env.HARDCOVER_ADMIN_EMAILS ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email.trim().toLowerCase());
}
