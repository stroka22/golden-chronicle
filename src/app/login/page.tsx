import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/auth-forms";
import { getSession } from "@/lib/data";
import { SIGN_IN_EMAIL_COOKIE, normalizeSignInEmail } from "@/lib/sign-in";
import { cookies } from "next/headers";
import { safeNextPath } from "@/lib/http";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sign in",
    description: "Sign in to Golden Chronicle with your email and password, or with a code sent to your email.",
    path: "/login",
  }),
  robots: { index: false, follow: false },
};

export default async function LoginPage({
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
      <h1 className="mt-4 text-4xl">Sign in</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        {showCode
          ? "Enter the 6-digit code from your email to open your Chronicles."
          : "Enter your email and password to open your Chronicles. Your browser can remember them for you."}
      </p>
      <LoginForm next={next} notice={params.notice} sentEmail={sentEmail} showCode={showCode} />
      <p className="mt-8 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Starting a Chronicle?{" "}
        <Link
          href={next === "/dashboard" ? "/signup" : `/signup?next=${encodeURIComponent(next)}`}
          className="font-semibold text-[var(--gc-accent)] underline underline-offset-4"
        >
          Create your place
        </Link>
        .
      </p>
    </article>
  );
}
