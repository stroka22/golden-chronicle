import type { Metadata } from "next";
import Link from "next/link";
import { isUnsubscribeToken, unsubscribeByToken } from "@/lib/newsletter";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const result = isUnsubscribeToken(token) ? await unsubscribeByToken(token, createAdminClient()) : "invalid";

  const copy = {
    unsubscribed: { title: "You're unsubscribed.", text: "You won't receive the Golden Owner's Weekly Note anymore. We're glad you stopped by, and you're always welcome back." },
    already: { title: "You're already unsubscribed.", text: "This address is not on the Golden Owner's Weekly Note list." },
    invalid: { title: "This unsubscribe link isn't valid.", text: "It may be incomplete or out of date. Use the unsubscribe link in the latest email, or contact us and we'll take care of it." },
    unavailable: { title: "We couldn't update your subscription right now.", text: "Please try the link again in a few minutes." },
  }[result];

  return (
    <article className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Golden Owner&apos;s Weekly Note</p>
      <h1 className="mt-4 text-4xl">{copy.title}</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">{copy.text}</p>
      <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
        <Link href="/" className="font-semibold text-[var(--gc-accent)] underline-offset-4 hover:underline">Home</Link>
        <Link href="/library" className="font-semibold text-[var(--gc-accent)] underline-offset-4 hover:underline">Library</Link>
        <Link href="/contact" className="font-semibold text-[var(--gc-accent)] underline-offset-4 hover:underline">Contact</Link>
      </p>
    </article>
  );
}
