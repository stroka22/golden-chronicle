import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoDesk } from "@/components/photos/photo-desk";
import { QuotaMeter } from "@/components/quota-meter";
import { quietButtonClass } from "@/components/ui";
import { registryConfig } from "@/lib/config";
import { sampleBooks, sampleDeskPhotos, sampleExtras, sampleNote, sampleUploadProgress } from "@/lib/keepsake/sample";

export const metadata: Metadata = {
  title: "Sample photograph Chronicles",
  robots: { index: false, follow: false },
};

export default function SampleDeskPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl overflow-x-clip px-4 py-12 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Sample Chronicles</p>
      <h1 className="mt-3 text-4xl">Barley</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">{sampleNote}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/keepsake/preview/book" className={`${quietButtonClass} no-underline`}>
          Sample book
        </Link>
        <Link href="/registry/preview" className={`${quietButtonClass} no-underline`}>
          Sample Chronicle
        </Link>
      </div>
      <div className="mt-8">
        <QuotaMeter photos={sampleDeskPhotos().length + 1} videos={1} />
      </div>
      <div className="mt-6">
        <PhotoDesk
          sample
          chronicleId="sample"
          photos={sampleDeskPhotos()}
          photosLeft={registryConfig.photoLibraryPerChronicle}
          videosLeft={registryConfig.videosPerChronicle - 1}
          extras={sampleExtras()}
          initialUploads={sampleUploadProgress()}
          books={sampleBooks().map((book) => ({ id: book.id, title: book.title }))}
        />
      </div>
    </article>
  );
}
