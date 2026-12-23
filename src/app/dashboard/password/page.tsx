import type { Metadata } from "next";
import Link from "next/link";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";
import { redirect } from "next/navigation";
import { Notice, buttonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { getVerifiedUser } from "@/lib/data";
import { safeNextPath } from "@/lib/http";
import { MIN_PASSWORD_LENGTH, hasChosenPassword } from "@/lib/sign-in";
import { setPassword, skipPasswordSetup } from "@/server/actions";

export const metadata: Metadata = { title: "Password", robots: { index: false, follow: false } };

export default async function PasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; next?: string; setup?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const setup = params.setup === "1";
  const { user } = await getVerifiedUser();
  if (!user) redirect("/login?next=" + encodeURIComponent("/dashboard/password"));
  const chosen = hasChosenPassword(user.user_metadata);
  const title = setup ? "Set your password" : chosen ? "Change password" : "Set your password";

  return (
    <article className="mx-auto max-w-lg px-4 pb-12 sm:px-8">
      <ChronicleBackBar href="/dashboard" label="Your Chronicles" />
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Chronicles</p>
      <h1 className="mt-4 text-4xl">{title}</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        {setup
          ? "You’re signed in. Choose a password now, and next time you can sign in with your email and password in one tap. You can skip this and keep using email codes."
          : "Choose a new password for signing in to your Chronicles."}
      </p>
      <div className="mt-6">
        <Notice notice={params.notice} />
      </div>
      <form action={setPassword} className="mt-8 grid gap-4">
        <input type="hidden" name="next" value={next} />
        {setup ? <input type="hidden" name="setup" value="1" /> : null}
        {/* Helps password managers save the password with the right email. */}
        <input type="email" name="username" autoComplete="username" value={user.email ?? ""} readOnly tabIndex={-1} aria-hidden="true" className="sr-only" />
        <label className={labelClass} htmlFor="password">
          New password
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
          Repeat new password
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
          Save password
        </button>
      </form>
      {setup ? (
        <form action={skipPasswordSetup} className="mt-4">
          <input type="hidden" name="next" value={next} />
          <button type="submit" className={quietButtonClass + " w-full"}>
            Skip for now
          </button>
        </form>
      ) : (
        <p className="mt-6 text-sm leading-6">
          <Link href="/dashboard" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Back to Your Chronicles
          </Link>
        </p>
      )}
    </article>
  );
}
