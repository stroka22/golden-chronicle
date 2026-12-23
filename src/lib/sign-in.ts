// Sign-in with email and password, with a one-time email code as the backup
// (forgot password, or no password set yet). The code is typed in the same
// browser, because the email link opens inside an email app on iPhone and that
// in-app browser does not share its sign-in with Safari.

export const SIGN_IN_EMAIL_COOKIE = "gc_signin_email";

/** Set in user_metadata once the person has chosen a password through this site. */
export const PASSWORD_SET_KEY = "gc_password_set";

/** Our own minimum. Supabase may require more, and its message is shown if so. */
export const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;

/** The one-time code from the email: 6 digits now; 7 or 8 are accepted too, in case an older email still carries an 8-digit code. */
export function normalizeSignInCode(value: string | null | undefined) {
  const digits = String(value ?? "").replace(/[\s-]+/g, "");
  return /^\d{6,8}$/.test(digits) ? digits : null;
}

export function normalizeSignInEmail(value: string | null | undefined) {
  const email = String(value ?? "").trim().toLowerCase();
  return email.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

/** Checks a new password and its repeat. Returns a friendly message, or null when it is fine. */
export function passwordProblem(password: string, confirm?: string | null) {
  if (!password) return "Enter a password.";
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters for your password.`;
  if (password.length > MAX_PASSWORD_LENGTH) return `Use ${MAX_PASSWORD_LENGTH} characters or fewer for your password.`;
  if (confirm !== undefined && confirm !== null && confirm !== password) return "The two passwords do not match.";
  return null;
}

/** True once the person has set a password on this site. */
export function hasChosenPassword(metadata: Record<string, unknown> | null | undefined) {
  return metadata?.[PASSWORD_SET_KEY] === true;
}

/**
 * After signing in with an email code, offer "Set your password" unless a password
 * was already chosen. It is only an offer: the page always lets them skip.
 */
export function shouldOfferPasswordSetup(metadata: Record<string, unknown> | null | undefined) {
  return !hasChosenPassword(metadata);
}

/** Where to go after a code sign-in: the set-password step when no password is chosen yet, else the destination. */
export function afterCodeSignInPath(metadata: Record<string, unknown> | null | undefined, next: string) {
  if (!shouldOfferPasswordSetup(metadata)) return next;
  return `/dashboard/password?setup=1&next=${encodeURIComponent(next)}`;
}

type AuthErrorLike = { code?: string; status?: number; message?: string } | null | undefined;

/** Turns a Supabase auth error into a short, friendly message. Never echoes the raw message for unknown errors. */
export function authErrorMessage(
  error: AuthErrorLike,
  context: "password-signin" | "signup" | "send-code" | "verify-code" | "set-password",
) {
  const code = error?.code ?? "";
  const message = error?.message ?? "";
  if (code === "over_request_rate_limit" || code === "over_email_send_rate_limit" || error?.status === 429) {
    return context === "send-code" || context === "signup"
      ? "Too many emails were requested. Wait a few minutes and try again."
      : "Too many tries. Wait a few minutes and try again.";
  }
  if (code === "email_address_invalid" || /invalid.*email|email.*invalid/i.test(message)) {
    return "That email address does not look right. Check it and try again.";
  }
  if (code === "email_provider_disabled" || code === "otp_disabled" || code === "provider_disabled") {
    return "Sign-in is not available right now. Please try again later.";
  }
  switch (context) {
    case "password-signin":
      if (code === "email_not_confirmed") {
        return "Your email is not confirmed yet. Use “Email me a code” below to finish setting up your account.";
      }
      return "That email and password did not match. If you have not set a password yet, or forgot it, use “Email me a code” below.";
    case "signup":
      if (code === "user_already_exists" || code === "email_exists" || /already registered/i.test(message)) {
        return "There is already an account with that email. Sign in, or use “Email me a code” on the sign-in page.";
      }
      if (code === "signup_disabled") return "New accounts are not open right now. Please try again later.";
      if (code === "weak_password") return weakPasswordMessage(message);
      return "Your account could not be created. Wait a moment and try again.";
    case "send-code":
      return "The email could not be sent. Wait a moment and try again.";
    case "verify-code":
      if (code === "otp_expired" || /expired|invalid/i.test(message)) {
        return "That code did not work. It may be mistyped, expired, or already used by the link. Send a new code and try again.";
      }
      return "That code could not be checked. Wait a moment and try again.";
    case "set-password":
      if (code === "weak_password") return weakPasswordMessage(message);
      if (code === "same_password") return "That is already your password. Choose a different one.";
      if (code === "reauthentication_needed" || code === "reauthentication_not_valid") {
        return "For safety, sign out and sign back in with “Email me a code”, then set your password.";
      }
      return "Your password could not be saved. Wait a moment and try again.";
  }
}

function weakPasswordMessage(message: string) {
  const atLeast = /at least (\d+)/i.exec(message)?.[1];
  if (atLeast) return `Use at least ${atLeast} characters for your password.`;
  return "That password is too easy to guess. Try a longer one with a mix of words and numbers.";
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
