import type { Metadata } from "next";
import { ChronicleFields } from "@/components/chronicle-fields";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";
import { Notice, buttonClass } from "@/components/ui";
import { createChronicle } from "@/server/actions";

export const metadata: Metadata = { title: "Begin a Chronicle", robots: { index: false, follow: false } };

export default async function NewChroniclePage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const params = await searchParams;

  return (
    <article className="mx-auto max-w-2xl px-4 pb-12 sm:px-8">
      <ChronicleBackBar href="/dashboard" label="Your Chronicles" />
      <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">A new sheet</p>
      <h1 className="mt-3 text-4xl">Begin a Chronicle</h1>
      <p className="mt-4 text-[var(--gc-brown-soft)]">
        Start with the name and the facts you want on the title page. Chapters, milestones, photos and films, and private health notes come next.
      </p>
      <div className="mt-6">
        <Notice notice={params.notice} />
      </div>
      <form action={createChronicle} className="mt-8 grid gap-6">
        <ChronicleFields includeSlug={false} />
        <button type="submit" className={buttonClass}>
          Begin
        </button>
      </form>
    </article>
  );
}
