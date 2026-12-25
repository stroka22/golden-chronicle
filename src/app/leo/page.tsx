import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/article-parts";
import { JsonLd, absoluteUrl } from "@/components/json-ld";
import { LeoInstagramGrid } from "@/components/leo-instagram-grid";
import { quietButtonClass } from "@/components/ui";
import { leoInstagramReels } from "@/content/leo-instagram";
import { leo } from "@/content/leo";
import { leoChannel } from "@/data/leo-videos";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Leo is Brian’s Golden Retriever and the star of Leo Says No. Watch his videos on Instagram, where new ones post first, or play the same videos here in the same order as his Instagram grid, with links to the matching Golden Chronicle guide or gear page.";

export const metadata = pageMetadata({
  title: "Leo’s Corner: Leo Says No Videos",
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
      sameAs: [leo.instagramUrl, leo.facebookUrl, leo.tiktokUrl, leoChannel.url],
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: leoInstagramReels.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: leoInstagramReels.map((reel, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: reel.title,
        url: reel.url,
        image: absoluteUrl(reel.cover),
      })),
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <Breadcrumbs
        currentPath="/leo"
        items={[{ label: "Golden Chronicle", href: "/" }, { label: "Leo’s Corner" }]}
      />
      <JsonLd data={collection} />
      <div className="mt-4">
        <PageIntro kicker="Leo’s Corner" title="Meet Leo">
          <p>
            Leo is Brian’s Golden Retriever and the star of Leo Says No, his animated series. Press play on any video
            here, then follow the link in the player to the matching guide or gear page.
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
        {", "}
        <a href={leo.facebookUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--gc-brown-deep)]">
          Facebook<span className="sr-only"> (Leo Says No, opens in a new tab)</span>
        </a>
        {" and "}
        <a href={leo.tiktokUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--gc-brown-deep)]">
          TikTok ({leo.tiktokHandle})<span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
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
          Leo’s videos
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          The same videos, in the same order, as Leo’s Instagram grid. Tap any cover to play it here.
        </p>
        <div className="mt-6">
          <LeoInstagramGrid reels={leoInstagramReels} />
        </div>
      </section>
    </div>
  );
}
