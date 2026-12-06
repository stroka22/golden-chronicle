import Link from "next/link";
import { ChronicleCta, PageIntro } from "@/components/article-parts";
import { buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import { embedUrl, leo, shortUrl, thumbnailUrl } from "@/content/leo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Leo’s Corner: meet the real Leo",
  description:
    "Leo is a real Golden Retriever who has traveled across America with his family. He stars in Leo Says No, an animated series of YouTube Shorts.",
  path: "/leo",
});

function NewTabNote() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

export default function LeoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <PageIntro kicker="Leo’s Corner" title="Meet the real Leo">
            <p className="font-serif text-2xl leading-9 text-[var(--gc-brown-deep)] italic">{leo.tagline}</p>
            <p>
              Leo is a real Golden Retriever who has traveled across America with his family. He stars in Leo Says No, an
              animated series of YouTube Shorts.
            </p>
          </PageIntro>
          <p className="mt-8 flex flex-wrap gap-3">
            <a href={leo.channelUrl} target="_blank" rel="noopener noreferrer" className={`${buttonClass} no-underline`}>
              Watch Leo Says No on YouTube
              <NewTabNote />
            </a>
            <Link href="/signup" className={`${quietButtonClass} no-underline`}>
              Start your Golden’s Chronicle
            </Link>
          </p>
        </div>

        <figure className="mx-auto w-full max-w-xs md:mx-0">
          <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-brown-deep)] shadow-[0_4px_20px_rgba(59,42,26,0.12)]">
            <iframe
              src={embedUrl(leo.trailer.id)}
              title={leo.trailer.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
          <figcaption className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{leo.trailer.title}</figcaption>
        </figure>
      </div>

      <section aria-labelledby="shorts-heading" className="mt-16">
        <p className={kickerClass}>From the channel</p>
        <h2 id="shorts-heading" className="mt-2 text-3xl">
          A few Leo Says No favorites
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">Each Short opens on YouTube in a new tab.</p>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {leo.shorts.map((short) => (
            <li key={short.id}>
              <a
                href={shortUrl(short.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white/70 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]"
              >
                {/* YouTube serves fixed-size thumbnails; a plain <img> keeps them off the image optimizer. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbnailUrl(short.id)}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[9/16] w-full bg-[var(--gc-brown-deep)] object-cover"
                />
                <span className="flex-1 p-4 text-sm leading-6 font-semibold text-[var(--gc-brown-deep)]">
                  {short.title}
                  <NewTabNote />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="leo-chronicle-heading"
        className="mt-16 rounded-2xl border border-dashed border-[var(--gc-gold)] bg-white/60 px-6 py-10 text-center"
      >
        <p className={kickerClass}>In the Registry</p>
        <h2 id="leo-chronicle-heading" className="mt-2 text-3xl">
          Leo’s Chronicle
        </h2>
        <p className="mt-3 text-lg leading-8 text-[var(--gc-brown-soft)]">Leo’s own Chronicle is being written. Coming soon.</p>
      </section>

      <section
        aria-labelledby="watch-heading"
        className="mt-16 rounded-2xl bg-[var(--gc-accent)] px-6 py-12 text-center text-[var(--gc-surface)] sm:px-10"
      >
        <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-gold-soft)] uppercase">Leo Says No</p>
        <h2 id="watch-heading" className="mt-3 text-3xl sm:text-4xl">
          Follow Leo’s animated adventures
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-lg leading-8 text-[rgba(252,247,238,0.85)]">{leo.tagline}</p>
        <p className="mt-8">
          <a
            href={leo.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-[var(--gc-gold)] px-8 text-base font-semibold text-[var(--gc-brown-deep)] no-underline"
          >
            Watch Leo Says No on YouTube
            <NewTabNote />
          </a>
        </p>
      </section>

      <ChronicleCta title="Start your Golden’s Chronicle" action="Start your Golden’s Chronicle">
        Every Golden has a personality worth keeping. A Chronicle holds their story: the milestones, the photographs, the films,
        and the small habits only your family knows.
      </ChronicleCta>
    </div>
  );
}
