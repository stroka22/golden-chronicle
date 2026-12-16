import Link from "next/link";
import { Notice, buttonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { MIN_PASSWORD_LENGTH } from "@/lib/sign-in";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { sendSignInCode, signInWithPassword, signUpWithPassword, verifySignInCode } from "@/server/actions";

const linkButtonClass =
  "inline-flex min-h-11 items-center justify-center text-sm font-semibold text-[var(--gc-accent)] underline underline-offset-4";

function NotConnected() {
  return (
    <p className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
      The registry is not connected yet. Public pages remain open.
    </p>
  );
}

function EmailField({ id, defaultValue, autoFocus }: { id: string; defaultValue?: string; autoFocus?: boolean }) {
  return (
    <label className={labelClass} htmlFor={id}>
      Email
      <input
        id={id}
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        maxLength={320}
        defaultValue={defaultValue ?? ""}
        autoFocus={autoFocus}
        className={inputClass}
      />
    </label>
  );
}

/** Code entry shown after an email with a 6-digit code was sent. */
export function CodeForm({
  next,
  from,
  sentEmail,
  backHref,
  backLabel,
}: {
  next: string;
  from: "login" | "signup";
  sentEmail?: string;
  backHref: string;
  backLabel: string;
}) {
  return (
    <section className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-5">
      <h2 className="text-xl">Enter the code from the email</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Stay in this browser. Open the email only to read the 6-digit code, then type it here. You do not need to tap the link. Each code works once.
      </p>
      <form action={verifySignInCode} className="mt-4 grid gap-4">
        <input type="hidden" name="next" value={next} />
        <input type="hidden" name="from" value={from} />
        <EmailField id="code-email" defaultValue={sentEmail} />
        <label className={labelClass} htmlFor="code">
          Code from the email
          <input
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9 \-]{6,12}"
            required
            maxLength={12}
            className={inputClass + " text-lg tracking-[0.3em]"}
          />
        </label>
        <button type="submit" className={buttonClass}>
          Continue
        </button>
      </form>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
        <form action={sendSignInCode}>
          <input type="hidden" name="next" value={next} />
          <input type="hidden" name="from" value={from} />
          <input type="hidden" name="email" value={sentEmail ?? ""} />
          {sentEmail ? (
            <button type="submit" className={linkButtonClass}>
              Send a new code
            </button>
          ) : null}
        </form>
        <Link href={backHref} className={linkButtonClass}>
          {backLabel}
        </Link>
      </div>
    </section>
  );
}

export function LoginForm({
  next,
  notice,
  sentEmail,
  showCode,
}: {
  next: string;
  notice?: string;
  sentEmail?: string;
  showCode: boolean;
}) {
  const configured = isSupabaseConfigured();
  const codeHref = `/login?step=code&next=${encodeURIComponent(next)}`;
  const passwordHref = next === "/dashboard" ? "/login" : `/login?next=${encodeURIComponent(next)}`;
  return (
    <>
      <div className="mt-6">
        <Notice notice={notice} />
      </div>
      {!configured ? (
        <NotConnected />
      ) : showCode ? (
        <CodeForm next={next} from="login" sentEmail={sentEmail} backHref={passwordHref} backLabel="Sign in with a password instead" />
      ) : (
        <form className="mt-8 grid gap-4">
          <input type="hidden" name="next" value={next} />
          <input type="hidden" name="from" value="login" />
          <EmailField id="email" defaultValue={sentEmail} />
          <label className={labelClass} htmlFor="password">
            Password
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={72}
              className={inputClass}
            />
          </label>
          <button type="submit" formAction={signInWithPassword} className={buttonClass}>
            Sign in
          </button>
          <div className="mt-2 border-t border-[var(--gc-line)] pt-4 text-center">
            <button type="submit" formAction={sendSignInCode} formNoValidate className={linkButtonClass}>
              Forgot password or no password yet? Email me a code
            </button>
            <p className="text-xs leading-5 text-[var(--gc-brown-soft)]">
              We email you a 6-digit code. Enter it here, in this browser.
            </p>
            <noscript>
              <p className="mt-2 text-xs">
                <Link href={codeHref}>Already have a code? Enter it here.</Link>
              </p>
            </noscript>
          </div>
        </form>
      )}
    </>
  );
}

export function SignupForm({
  next,
  notice,
  sentEmail,
  showCode,
}: {
  next: string;
  notice?: string;
  sentEmail?: string;
  showCode: boolean;
}) {
  const configured = isSupabaseConfigured();
  const signupHref = next === "/dashboard" ? "/signup" : `/signup?next=${encodeURIComponent(next)}`;
  return (
    <>
      <div className="mt-6">
        <Notice notice={notice} />
      </div>
      {!configured ? (
        <NotConnected />
      ) : showCode ? (
        <CodeForm next={next} from="signup" sentEmail={sentEmail} backHref={signupHref} backLabel="Start over" />
      ) : (
        <>
          <form action={signUpWithPassword} className="mt-8 grid gap-4">
            <input type="hidden" name="next" value={next} />
            <EmailField id="email" />
            <label className={labelClass} htmlFor="password">
              Password
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={MIN_PASSWORD_LENGTH}
                maxLength={72}
                className={inputClass}
              />
              <span className="font-normal text-[var(--gc-brown-soft)]">At least {MIN_PASSWORD_LENGTH} characters.</span>
            </label>
            <label className={labelClass} htmlFor="password_confirm">
              Repeat password
              <input
                id="password_confirm"
                name="password_confirm"
                type="password"
                autoComplete="new-password"
                required
                minLength={MIN_PASSWORD_LENGTH}
                maxLength={72}
                className={inputClass}
              />
            </label>
            <button type="submit" className={buttonClass}>
              Create my account
            </button>
          </form>
          <div className="mt-6 border-t border-[var(--gc-line)] pt-4 text-center">
            <Link href={`/signup?step=code&next=${encodeURIComponent(next)}`} className={quietButtonClass + " no-underline"}>
              Have a code from an email? Enter it
            </Link>
          </div>
        </>
      )}
    </>
  );
}
