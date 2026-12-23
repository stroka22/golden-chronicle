import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookStudio } from "@/components/keepsake/book-studio";
import { quietButtonClass } from "@/components/ui";
import { sampleBooks, sampleDeskPhotos, sampleNote, sampleStory } from "@/lib/keepsake/sample";

export const metadata: Metadata = {
  title: "Sample keepsake book",
  robots: { index: false, follow: false },
};

export default async function SampleBookPage({
  searchParams,
}: {
  searchParams: Promise<{ book?: string; add?: string; hardcover?: string; lowres?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const query = await searchParams;
  const books = sampleBooks();
  const current = books.find((book) => book.id === query.book) ?? books[0];
  if (!current) notFound();
  // ?hardcover=open shows the open order form (the button goes nowhere); ?lowres=1 shrinks two photos to show the print warning.
  const photos = sampleDeskPhotos().map((photo, index) =>
    query.lowres === "1" && (index === 2 || index === 5) ? { ...photo, width: 640, height: 427 } : photo,
  );
  const addPhotoIds = (query.add ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  return (
    <article className="mx-auto w-full min-w-0 max-w-5xl overflow-x-clip px-4 py-10 sm:px-8">
      <p className="mb-4 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">{sampleNote}</p>
      <Link href="/keepsake/preview" className={`${quietButtonClass} no-underline`}>
        Sample Chronicles
      </Link>
      <nav className="mt-6 flex gap-2 overflow-x-auto" aria-label="Sample books">
        {books.map((book) => (
          <Link
            key={book.id}
            href={`/keepsake/preview/book?book=${book.id}`}
            className={`${book.id === current.id ? "bg-[#143047] text-[#fcf7ee]" : "border border-[#143047] text-[#143047]"} inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold no-underline`}
          >
            {book.title}
          </Link>
        ))}
      </nav>
      <div className="mt-6">
        <BookStudio
          key={current.id}
          sample
          chronicleId={query.hardcover === "open" ? "00000000-0000-4000-8000-000000000000" : undefined}
          bookId={current.id}
          chronicleName="Barley"
          photos={photos}
          initial={current}
          addPhotoIds={addPhotoIds}
          libraryHref="/keepsake/preview#library"
          story={current.story ? sampleStory() : null}
          hardcover={query.hardcover === "open" ? { open: true, action: "#" } : null}
        />
      </div>
    </article>
  );
}
