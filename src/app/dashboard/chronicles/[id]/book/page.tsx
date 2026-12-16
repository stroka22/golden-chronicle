import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BookStudio } from "@/components/keepsake/book-studio";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";
import { chronicleKeepsakeLinks, KeepsakeCompare } from "@/components/keepsake-compare";
import { Notice, quietButtonClass } from "@/components/ui";
import { hardcoverStatus } from "@/lib/hardcover/checkout";
import { yearsLabel } from "@/lib/keepsake/arrange";
import { getSession, loadKeepsakeBooks, loadOwnedChronicle } from "@/lib/data";

export const metadata: Metadata = { title: "Keepsake book", robots: { index: false, follow: false } };

export default async function KeepsakeBookPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ book?: string; new?: string; add?: string; notice?: string; checkout?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const session = await getSession();
  if (!session.supabase || !session.userId) redirect("/login");
  const owned = await loadOwnedChronicle(session.supabase, id);
  if (!owned || owned.chronicle.owner_id !== session.userId) notFound();
  const keepsake = await loadKeepsakeBooks(session.supabase, id);
  const creating = query.new === "1";
  const current = creating ? null : keepsake.books.find((book) => book.id === query.book) ?? keepsake.books[0] ?? null;
  const addPhotoIds = (query.add ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  const hardcover = { open: hardcoverStatus().open, action: "/api/hardcover/checkout" };
  const notice = query.notice ?? (query.checkout === "cancelled" ? "Checkout was cancelled. Nothing was charged." : undefined);
  const fallback = {
    title: owned.chronicle.name,
    yearsLabel: yearsLabel(owned.chronicle.birth_date, null),
    dedication: owned.chronicle.dedication ?? "",
  };

  return (
    <article className="mx-auto w-full min-w-0 max-w-5xl px-4 pb-10 sm:px-8 sm:pb-12">
      <ChronicleBackBar
        href={`/dashboard/chronicles/${id}`}
        label={owned.chronicle.name + "'s Chronicle"}
        trail={[
          { href: "/dashboard", label: "Your Chronicles" },
          { href: `/dashboard/chronicles/${id}`, label: owned.chronicle.name + "'s Chronicle" },
        ]}
        current="Keepsake book"
      />
      {keepsake.books.length > 0 ? (
        <nav className="mt-6 flex gap-2 overflow-x-auto pb-1" aria-label="Books">
          {keepsake.books.map((book) => (
            <Link
              key={book.id}
              href={`/dashboard/chronicles/${id}/book?book=${book.id}`}
              className={`${current?.id === book.id ? "bg-[#143047] text-[#fcf7ee]" : "border border-[#143047] text-[#143047]"} inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold no-underline`}
            >
              {book.title}
            </Link>
          ))}
          <Link href={`/dashboard/chronicles/${id}/book?new=1`} className={`${quietButtonClass} shrink-0 no-underline`}>
            New book
          </Link>
        </nav>
      ) : null}
      {keepsake.problem ? (
        <p className="mt-6 rounded-2xl border border-[var(--gc-line)] bg-white/80 px-4 py-3 text-sm leading-6">
          {keepsake.problem === "missing"
            ? "The keepsake book is waiting on the database migration. Apply it in Supabase, then reload this page."
            : "The book could not be loaded."}
        </p>
      ) : null}
      {notice ? (
        <div className="mt-6">
          <Notice notice={notice} />
        </div>
      ) : null}
      <div className="mt-6">
        <BookStudio
          key={current?.id ?? "new"}
          chronicleId={owned.chronicle.id}
          bookId={current?.id ?? null}
          chronicleName={owned.chronicle.name}
          photos={owned.photos}
          initial={current}
          defaults={fallback}
          addPhotoIds={addPhotoIds}
          libraryHref={`/dashboard/chronicles/${id}#photographs`}
          hardcover={hardcover}
        />
      </div>
      <KeepsakeCompare links={chronicleKeepsakeLinks(id)} hardcoverOpen={hardcover.open} id="keepsake-compare" />
    </article>
  );
}
