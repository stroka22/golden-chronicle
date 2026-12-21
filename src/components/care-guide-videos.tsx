import Image from "next/image";
import Link from "next/link";
import {
  careGuideVideoAnchor,
  careGuideVideoPoster,
  careGuideVideosForPath,
  careGuideVideoSrc,
  type CareGuideVideo,
} from "@/data/care-guide-videos";

const pine = "#1f3d2e";

/** A vertical 9:16 player with a poster frame, native controls and no autoplay. */
export function CareGuideVideoPlayer({ video, featured = false }: { video: CareGuideVideo; featured?: boolean }) {
  return (
    <figure
      id={careGuideVideoAnchor(video)}
      className={`flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border bg-white/85 ${
        featured ? "border-[var(--gc-gold)] shadow-[0_6px_24px_rgba(59,42,26,0.10)]" : "border-[var(--gc-line)]"
      }`}
    >
      <div className="relative aspect-[9/16] w-full bg-[#143047]">
        <video
          className="absolute inset-0 h-full w-full object-contain"
          controls
          playsInline
          preload="metadata"
          poster={careGuideVideoPoster(video)}
          aria-label={`${video.label}: ${video.title}`}
        >
          <source src={careGuideVideoSrc(video)} type="video/mp4" />
          Your browser can&rsquo;t play this video.
        </video>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-xs font-semibold text-white"
        >
          {video.duration}
        </span>
      </div>
      <figcaption className="flex flex-1 flex-col px-4 pt-3 pb-4">
        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-[#8e2c3f] uppercase">
          {video.label} · <span className="sr-only">Length </span>
          {video.duration}
        </p>
        <h3 className="mt-1 font-serif text-xl leading-6 text-[var(--gc-brown-deep)]">{video.title}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-6 text-[var(--gc-brown-soft)]">{video.summary}</p>
        {video.guides.length > 0 ? (
          <p className="mt-2 text-sm leading-6">
            <span className="text-[var(--gc-brown-soft)]">Read the guide: </span>
            {video.guides.map((guide, index) => (
              <span key={guide.href}>
                {index > 0 ? <span aria-hidden="true"> · </span> : null}
                <Link href={guide.href} className="font-semibold underline underline-offset-4" style={{ color: pine }}>
                  {guide.title}
                </Link>
              </span>
            ))}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Compact link card on a matching Health & Care article, pointing to the short on /care-guide. */
export function CareGuideVideoLinks({ path }: { path: string }) {
  const videos = careGuideVideosForPath(path);
  if (videos.length === 0) return null;
  return (
    <aside aria-label="Golden Care Guide short videos" data-pagefind-ignore="" className="mt-6 grid gap-3 print:hidden">
      {videos.map((video) => (
        <Link
          key={video.id}
          href={`/care-guide#${careGuideVideoAnchor(video)}`}
          className="flex items-center gap-4 rounded-2xl border border-[var(--gc-gold)] bg-[#fbf3e1] p-3 text-inherit no-underline transition-colors hover:bg-[#f7ebcf]"
        >
          <span className="relative block aspect-[9/16] w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--gc-line)] sm:w-20">
            <Image src={careGuideVideoPoster(video)} alt="" fill sizes="80px" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-black/60 text-xs text-white">▶</span>
            </span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.7rem] font-semibold tracking-[0.14em] text-[#8e2c3f] uppercase">
              Watch · Golden Care Guide short · {video.duration}
            </span>
            <span className="mt-1 block font-serif text-lg leading-6" style={{ color: pine }}>
              {video.title}
            </span>
            <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{video.summary}</span>
          </span>
        </Link>
      ))}
    </aside>
  );
}
