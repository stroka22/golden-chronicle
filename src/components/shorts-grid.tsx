import { leoShortUrl, leoShortVideoIds, leoThumbnailUrl } from "@/content/leo-shorts";

export function ShortsGrid() {
  if (leoShortVideoIds.length === 0) {
    return (
      <p className="mt-6 rounded-2xl border border-dashed border-[var(--gc-gold)] bg-white/60 px-6 py-10 text-center text-lg leading-8 text-[var(--gc-brown-soft)]">
        Videos coming soon.
      </p>
    );
  }

  return (
    <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {leoShortVideoIds.map((id) => (
        <li key={id}>
          <a
            href={leoShortUrl(id)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white/70 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]"
          >
            {/* YouTube serves fixed-size thumbnails; a plain img keeps them off the optimizer. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={leoThumbnailUrl(id)}
              alt=""
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
              className="aspect-[9/16] w-full bg-[var(--gc-brown-deep)] object-cover"
            />
            <span className="p-4 text-sm font-semibold text-[var(--gc-brown-deep)]">
              Watch on YouTube
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
