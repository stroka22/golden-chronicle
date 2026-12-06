import { PageIntro } from "@/components/article-parts";
import { ShortsGrid } from "@/components/shorts-grid";
import { leoChannel } from "@/content/leo-shorts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Leo’s Corner",
  description:
    "Leo is Brian’s Golden Retriever and the star of the Leo Says No YouTube Shorts channel. Watch the channel, and find Shorts here when they are added.",
  path: "/leo",
});

export default function LeoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <PageIntro kicker="Leo’s Corner" title="Meet Leo">
        <p>
          Leo is Brian’s Golden Retriever. He stars on the Leo Says No channel, a series of YouTube Shorts.
        </p>
      </PageIntro>
      <p className="mt-8">
        <a
          href={leoChannel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-accent)] px-5 text-sm font-semibold text-[var(--gc-surface)] no-underline"
        >
          Watch {leoChannel.name} on YouTube
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
      <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">{leoChannel.handle}</p>

      <section aria-labelledby="shorts-heading" className="mt-16">
        <h2 id="shorts-heading" className="text-3xl">
          Shorts
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          When a Short is listed here, it opens on YouTube. The list comes from one config file and is empty until real
          videos are added.
        </p>
        <ShortsGrid />
      </section>
    </div>
  );
}
