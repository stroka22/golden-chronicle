import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth-forms";
import { getSession } from "@/lib/data";
import { SIGN_IN_EMAIL_COOKIE, normalizeSignInEmail } from "@/lib/sign-in";
import { cookies } from "next/headers";
import { safeNextPath } from "@/lib/http";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Create your Chronicle",
    description: "A free Chronicle to keep all your Golden&apos;s records and memories in one safe place. Create your Chronicle with your email and a password.",
    path: "/signup",
  }),
  robots: { index: false, follow: false },
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; next?: string; step?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const session = await getSession();
  if (session.userId) redirect(next);
  const sentEmail = normalizeSignInEmail((await cookies()).get(SIGN_IN_EMAIL_COOKIE)?.value) ?? undefined;
  const showCode = params.step === "code";

  return (
    <article className="mx-auto max-w-lg px-4 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Chronicles</p>
      <h1 className="mt-4 text-4xl">Create your Chronicle</h1>
      <p className="mt-3 text-base font-semibold text-[var(--gc-brown-deep)]">A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.</p>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        {showCode
          ? "Enter the 6-digit code from your email to open your place in the registry."
          : "Enter your email and choose a password. Your browser can remember them, so signing in later takes one tap."}
      </p>
      <SignupForm next={next} notice={params.notice} sentEmail={sentEmail} showCode={showCode} />
      <p className="mt-8 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Already started?{" "}
        <Link
          href={next === "/dashboard" ? "/login" : `/login?next=${encodeURIComponent(next)}`}
          className="font-semibold text-[var(--gc-accent)] underline underline-offset-4"
        >
          Sign in
        </Link>
        .
      </p>
    </article>
  );
}
