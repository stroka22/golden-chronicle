import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/article-parts";
import { JsonLd, absoluteUrl } from "@/components/json-ld";
import { LeoHub } from "@/components/leo-hub";
import { buttonClass, quietButtonClass } from "@/components/ui";
import { leoChannel, leoThumbnailUrl, leoVideos } from "@/data/leo-videos";
import { leo } from "@/content/leo";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Leo is Brian’s Golden Retriever and the star of Leo Says No. Watch his videos on Instagram, where new ones post first, or play all 20 here, filter by topic, and jump to the matching Golden Chronicle guide or gear page.";

export const metadata = pageMetadata({
  title: "Leo’s Corner: Leo Says No Shorts",
  description,
  path: "/leo",
});

export default function LeoPage() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Leo’s Corner",
    description,
    url: absoluteUrl("/leo"),
    about: {
      "@type": "Thing",
      name: "Leo Says No",
      sameAs: [leo.instagramUrl, leoChannel.url],
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: leoVideos.length,
      itemListElement: leoVideos.map((video, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: video.title,
        url: video.url,
        image: leoThumbnailUrl(video.id),
      })),
    },
  };
  // VideoObject only where the upload date is verified.
  const videoObjects = leoVideos
    .filter((video) => video.uploadDate)
    .map((video) => ({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: video.title,
      description: video.title,
      thumbnailUrl: leoThumbnailUrl(video.id),
      uploadDate: video.uploadDate,
      contentUrl: video.url,
      embedUrl: `https://www.youtube.com/embed/${video.id}`,
    }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <Breadcrumbs
        currentPath="/leo"
        items={[{ label: "Golden Chronicle", href: "/" }, { label: "Leo’s Corner" }]}
      />
      <JsonLd data={collection} />
      {videoObjects.map((data) => (
        <JsonLd key={data.contentUrl} data={data} />
      ))}
      <div className="mt-4">
        <PageIntro kicker="Leo’s Corner" title="Meet Leo">
          <p>
            Leo is Brian’s Golden Retriever and the star of Leo Says No, his animated series. Press play on any video
            here, then follow the link under it to the matching guide or gear page.
          </p>
        </PageIntro>
      </div>
      <p className="mt-6 flex flex-wrap gap-3">
        <a
          href={leo.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-gold)] px-5 text-sm font-semibold text-[var(--gc-brown-deep)] no-underline transition-colors hover:bg-[var(--gc-gold-soft)]"
        >
          Watch Leo on Instagram
          <span className="sr-only"> ({leo.instagramHandle}, opens in a new tab)</span>
        </a>
        <Link href="/tools/leo-photos" className={quietButtonClass}>
          Leo’s photos
        </Link>
      </p>
      <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">
        All of Leo’s videos are posted on Instagram first: {leo.instagramHandle}.{" "}
        <a
          href={leoChannel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-[var(--gc-brown-deep)]"
        >
          Also on YouTube ({leoChannel.handle})<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>

      <Link
        href="/training"
        className="mt-6 block rounded-2xl border border-[var(--gc-gold)] bg-[#fbf3e1] p-4 text-inherit no-underline hover:bg-[#f7ebcf] sm:p-5"
      >
        <span className="block text-xs font-semibold tracking-[0.18em] text-[var(--gc-brown-soft)] uppercase">
          Training Center
        </span>
        <span className="mt-1 block font-serif text-xl text-[var(--gc-brown-deep)]">
          Leo breaks the rules. Here’s the fix.
        </span>
        <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">
          Jumping, pulling, counter surfing, recall, settling, and drop it: each with a Leo clip, a training video, and
          a free 7-Day Fix.
        </span>
      </Link>

      <section aria-labelledby="shorts-heading" className="mt-10 sm:mt-12">
        <h2 id="shorts-heading" className="text-3xl">
          Shorts
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Newest first. A Short loads its player only when you press play; otherwise you see Leo’s
          cover art. Upload dates are published only where they have been confirmed.
        </p>
        <div className="mt-6">
          <LeoHub videos={leoVideos} />
        </div>
      </section>
    </div>
  );
}
