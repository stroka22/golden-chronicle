import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DigitalShelf } from "@/components/digital/digital-shelf";
import { EditionPhotoStep } from "@/components/digital/edition-photo-step";
import { selectEditionPhotos } from "@/lib/digital/stages";
import { digitalEdition } from "@/lib/digital/products";
import { suggestedWallpapers } from "@/lib/digital/picks";
import { phoneWallpapers } from "@/lib/digital/products";
import { sampleDigitalSource } from "@/lib/digital/sample";
import { yearsLine } from "@/lib/digital/stages";
import { sampleNote } from "@/lib/keepsake/sample";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Sample digital keepsakes", robots: { index: false, follow: false } };

/** Sample desk for the digital keepsakes. ?state=owned shows the bought state. Development only. */
export default async function SampleDigitalPage({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const query = await searchParams;
  const source = sampleDigitalSource();
  const owned = query.state === "owned";
  const toPick = (photo: (typeof source.photos)[number]) => ({ id: photo.id, thumb: photo.thumbUrl ?? photo.url, caption: photo.caption });
  const cover = source.photos.find((photo) => photo.isCover) ?? null;
  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl px-4 py-10 sm:px-8 sm:py-12">
      <p className="rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{sampleNote}</p>
      <p className="mt-8 text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Digital keepsakes</p>
      <h1 className="mt-2 text-4xl">Made from {source.name}&apos;s Chronicle</h1>
      <p className="mt-3 text-lg leading-8 text-[var(--gc-brown-soft)]">
        Keepsakes made from the photographs and milestones you have added. Add more and they appear the next time you download.
      </p>
      <div className="mt-8">
        <EditionPhotoStep
          chronicleId={null}
          sample
          photos={source.photos.map((photo) => ({ id: photo.id, thumb: photo.thumbUrl ?? photo.url, caption: photo.caption, date: photo.takenOn, isCover: photo.isCover, milestone: Boolean(photo.milestone) }))}
          automaticIds={selectEditionPhotos(source.photos, digitalEdition.photoCap).map((photo) => photo.id)}
          savedIds={null}
          cap={digitalEdition.photoCap}
        />
      </div>
      <div className="mt-8">
        <DigitalShelf
          state={{
            name: source.name,
            years: yearsLine(source),
            photoCount: source.photos.length,
            coverUrl: cover?.url ?? null,
            purchased: owned,
            checkoutReady: false,
            editionLink: owned ? siteConfig.url + "/keepsake/preview/digital/web" : null,
            shareAssets: { qrSrc: "/keepsake/preview/digital/share/qr", cardHref: "/keepsake/preview/digital/share/card" },
            freeBookHref: "/keepsake/preview/book",
            editionHref: (format) => "/keepsake/preview/digital/edition?format=" + format,
            posterHref: (size) => "/keepsake/preview/digital/poster?size=" + size,
            wallpaperHref: "/keepsake/preview/digital/wallpaper",
            wallpapers: { suggested: suggestedWallpapers(source.photos, phoneWallpapers.suggested).map(toPick), all: source.photos.map(toPick) },
            checkout: null,
          }}
        />
      </div>
    </article>
  );
}
