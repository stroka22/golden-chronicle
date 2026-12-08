import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookStudio } from "@/components/keepsake/book-studio";
import { quietButtonClass } from "@/components/ui";
import { sampleBook, sampleDeskPhotos, sampleNote } from "@/lib/keepsake/sample";

export const metadata: Metadata = {
  title: "Sample keepsake book",
  robots: { index: false, follow: false },
};

export default function SampleBookPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const book = sampleBook();
  return (
    <article className="mx-auto w-full min-w-0 max-w-5xl overflow-x-clip px-4 py-10 sm:px-8">
      <p className="mb-4 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">{sampleNote}</p>
      <Link href="/keepsake/preview" className={`${quietButtonClass} no-underline`}>
        Sample desk
      </Link>
      <div className="mt-6">
        <BookStudio
          sample
          chronicleName="Barley"
          photos={sampleDeskPhotos()}
          initial={book}
          libraryHref="/keepsake/preview#library"
        />
      </div>
    </article>
  );
}
