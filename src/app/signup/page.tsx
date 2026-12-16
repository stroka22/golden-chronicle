import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { MagicLinkForm } from "@/components/magic-link-form";
import { getSession } from "@/lib/data";
import { SIGN_IN_EMAIL_COOKIE, normalizeSignInEmail } from "@/lib/sign-in";
import { cookies } from "next/headers";
import { safeNextPath } from "@/lib/http";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Start a Chronicle",
    description: "Create your place in the Golden Chronicle registry. One email link, no password.",
    path: "/signup",
  }),
  robots: { index: false, follow: false },
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; next?: string; code?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const session = await getSession();
  if (session.userId) redirect(next);
  const sentEmail = normalizeSignInEmail((await cookies()).get(SIGN_IN_EMAIL_COOKIE)?.value) ?? undefined;

  return (
    <article className="mx-auto max-w-lg px-4 py-16 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Chronicles</p>
      <h1 className="mt-4 text-4xl">Start a Chronicle</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        Enter your email. We will send one link that opens your place in the registry. If you already have one, the same
        link signs you in. There is no password.
      </p>
      <MagicLinkForm
        next={next}
        notice={params.notice}
        submitLabel="Send the link"
        sentEmail={sentEmail}
        showCode={params.code === "1"}
      />
      <p className="mt-8 text-sm leading-6 text-[var(--gc-brown-soft)]">
        Already started?{" "}
        <Link href="/login" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          Sign in
        </Link>
        .
      </p>
    </article>
  );
}
