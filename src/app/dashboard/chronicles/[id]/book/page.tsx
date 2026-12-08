import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BookStudio } from "@/components/keepsake/book-studio";
import { quietButtonClass } from "@/components/ui";
import { yearsLabel } from "@/lib/keepsake/arrange";
import { getSession, loadKeepsake, loadOwnedChronicle } from "@/lib/data";

export const metadata: Metadata = { title: "Keepsake book", robots: { index: false, follow: false } };

export default async function KeepsakeBookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session.supabase || !session.userId) redirect("/login");
  const owned = await loadOwnedChronicle(session.supabase, id);
  if (!owned || owned.chronicle.owner_id !== session.userId) notFound();
  const keepsake = await loadKeepsake(session.supabase, id);
  const fallback = {
    title: owned.chronicle.name,
    yearsLabel: yearsLabel(owned.chronicle.birth_date, owned.chronicle.passing_date),
    dedication: owned.chronicle.dedication ?? "",
    trimSize: "square_8" as const,
    notifyEmail: "",
    pages: [],
  };

  return (
    <article className="mx-auto w-full min-w-0 max-w-5xl overflow-x-clip px-4 py-10 sm:px-8 sm:py-12">
      <Link href={`/dashboard/chronicles/${id}#photographs`} className={`${quietButtonClass} no-underline`}>
        Back to photographs
      </Link>
      {keepsake.problem ? (
        <p className="mt-6 rounded-2xl border border-[var(--gc-line)] bg-white/80 px-4 py-3 text-sm leading-6">
          {keepsake.problem === "missing"
            ? "The keepsake book is waiting on the database migration. Apply it in Supabase, then reload this page."
            : "The book could not be loaded."}
        </p>
      ) : null}
      <div className="mt-6">
        <BookStudio
          chronicleId={owned.chronicle.id}
          chronicleName={owned.chronicle.name}
          photos={owned.photos}
          initial={keepsake.book}
          defaults={fallback}
          libraryHref={`/dashboard/chronicles/${id}#photographs`}
        />
      </div>
    </article>
  );
}
