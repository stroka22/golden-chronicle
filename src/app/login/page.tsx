import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Notice } from "@/components/ui";
import { buttonClass, inputClass, labelClass } from "@/components/ui";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getSession } from "@/lib/data";
import { safeNextPath } from "@/lib/http";
import { pageMetadata } from "@/lib/metadata";
import { sendMagicLink } from "@/server/actions";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sign in",
    description: "Sign in to Golden Chronicle with an email link. There is no password.",
    path: "/login",
  }),
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; next?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const session = await getSession();
  if (session.userId) redirect(next);

  const configured = isSupabaseConfigured();

  return (
    <article className="mx-auto max-w-lg px-4 py-16 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">The keeper’s desk</p>
      <h1 className="mt-4 text-4xl">Sign in</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        Enter your email. We will send one link. If you are new, that link begins your place in the registry. There is no password.
      </p>
      <div className="mt-6">
        <Notice notice={params.notice} />
      </div>
      {configured ? (
        <form action={sendMagicLink} className="mt-8 grid gap-4">
          <input type="hidden" name="next" value={next} />
          <label className={labelClass} htmlFor="email">
            Email
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={320}
              className={inputClass}
            />
          </label>
          <button type="submit" className={buttonClass}>
            Send the link
          </button>
        </form>
      ) : (
        <p className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
          The registry is not connected yet. Public pages remain open.
        </p>
      )}
    </article>
  );
}
