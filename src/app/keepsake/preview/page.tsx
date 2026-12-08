import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoGrid } from "@/components/photos/photo-grid";
import { PhotoUploader } from "@/components/photos/photo-uploader";
import { quietButtonClass } from "@/components/ui";
import { registryConfig } from "@/lib/config";
import { sampleDeskPhotos, sampleNote, sampleUploadDrafts } from "@/lib/keepsake/sample";

export const metadata: Metadata = {
  title: "Sample photograph desk",
  robots: { index: false, follow: false },
};

export default function SampleDeskPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Sample desk</p>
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
      <div className="mt-8 grid gap-10">
        <PhotoUploader sample photosLeft={registryConfig.photoLibraryPerChronicle} demoDrafts={sampleUploadDrafts()} />
        <PhotoGrid sample chronicleId="sample" photos={sampleDeskPhotos()} />
      </div>
    </article>
  );
}
