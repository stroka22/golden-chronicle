// Sign-in by one-time code, for when the email link opens inside an email app
// (iPhone Mail, Gmail) instead of the normal browser.

export const SIGN_IN_EMAIL_COOKIE = "gc_signin_email";

/** The one-time code from the email: 6 digits by default, up to 10 if the project setting is raised. */
export function normalizeSignInCode(value: string | null | undefined) {
  const digits = String(value ?? "").replace(/[\s-]+/g, "");
  return /^\d{6,10}$/.test(digits) ? digits : null;
}

export function normalizeSignInEmail(value: string | null | undefined) {
  const email = String(value ?? "").trim().toLowerCase();
  return email.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

/**
 * Rebuilds the confirm-page address from the hidden form fields, so the owner can
 * paste it into their normal browser before tapping Continue. Returns a path only.
 */
export function confirmPathFromFields(fields: { token_hash?: string; type?: string; code?: string; next?: string }) {
  const params = new URLSearchParams();
  const next = fields.next ?? "";
  if (next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") && !next.includes("://")) {
    params.set("next", next);
  }
  const tokenHash = fields.token_hash ?? "";
  const type = fields.type ?? "";
  const code = fields.code ?? "";
  if (tokenHash && /^[A-Za-z0-9_-]{8,256}$/.test(tokenHash) && /^[a-z_]{3,20}$/.test(type)) {
    params.set("token_hash", tokenHash);
    params.set("type", type);
  } else if (code && /^[A-Za-z0-9_-]{8,256}$/.test(code)) {
    params.set("code", code);
  } else {
    return null;
  }
  return `/auth/confirm?${params.toString()}`;
}
