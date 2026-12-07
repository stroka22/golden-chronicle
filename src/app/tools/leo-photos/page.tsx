import Link from "next/link";
import { PhotoGallery } from "@/components/tools/photo-gallery";
import { Sources, ToolPage, panelClass, textLinkClass } from "@/components/tools/tool-page";
import { leoPhotos } from "@/data/leo-photos";
import { leoChannelSource } from "@/data/leo-sources";
import { siteConfig } from "@/lib/config";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "A gallery reserved for real photographs of Leo from Leo Says No. Photos are being prepared; watch his YouTube Shorts while you wait.";
export const metadata = toolMetadata("Leo’s photos", description, "/tools/leo-photos");

export default function LeoPhotosPage() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Leo’s photos",
    description,
    url: new URL("/tools/leo-photos", siteConfig.url).toString(),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: leoPhotos.length,
      itemListElement: leoPhotos.map((photo, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "ImageObject",
          contentUrl: new URL(photo.src, siteConfig.url).toString(),
          description: photo.alt,
          caption: photo.caption,
          width: photo.width,
          height: photo.height,
        },
      })),
    },
  };

  return (
    <ToolPage title="Leo’s photos" description={description} path="/tools/leo-photos" eyebrow="Leo Says No" schema={{ type: "none" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replaceAll("<", "\\u003c") }} />
      <section className={panelClass} aria-labelledby="leo-gallery-heading">
        <h2 id="leo-gallery-heading" className="mb-5 text-3xl">The photo collection</h2>
        <PhotoGallery
          photos={leoPhotos}
          emptyState={
            <div className="rounded-xl bg-[#f6e8c9] p-5">
              <p className="font-serif text-2xl leading-9">Leo&apos;s photo gallery is being prepared — real photos only</p>
              <p className="mt-3 leading-7">
                There are no photographs in this collection yet. We will not substitute the logo, stock images, or generated pictures.
                In the meantime, Leo Says No is the project’s YouTube Shorts channel about a Golden Retriever named Leo.
              </p>
              <Link href="/tools/leo-videos" className={`${textLinkClass} mt-3`}>Watch Leo’s videos</Link>
            </div>
          }
        />
      </section>

      <section className={panelClass} aria-labelledby="photo-viewing-heading">
        <h2 id="photo-viewing-heading" className="text-3xl">Viewing the gallery</h2>
        <p className="mt-3 leading-7">
          This space is for readers who would like to browse real photos of Leo. As photographs are added, select one to open a larger view with its caption.
          Use the Previous and Next buttons or your keyboard’s left and right arrows to browse, and Escape or the Close button to return to the grid.
          No photo uploads or account are needed to view this gallery.
        </p>
      </section>

      <Sources sources={[leoChannelSource]} />
    </ToolPage>
  );
}
