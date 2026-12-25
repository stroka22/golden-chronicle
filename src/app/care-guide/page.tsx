import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/article-parts";
import { JsonLd, absoluteUrl } from "@/components/json-ld";
import {
  careGuideDescription,
  careGuideImage,
  careGuidePath,
  careGuideSocial,
  careGuideTopics,
  careGuideUpdated,
} from "@/content/care-guide";
import { pageMetadata } from "@/lib/metadata";
import { CareGuideVideoPlayer } from "@/components/care-guide-videos";
import {
  careGuideAllVideos,
  careGuideEpisodes,
  careGuideIntroVideo,
  careGuideVideoPoster,
  careGuideVideoSrc,
} from "@/data/care-guide-videos";

export const metadata = pageMetadata({
  title: "The Golden Care Guide: Natural Care for Your Golden",
  description: careGuideDescription,
  path: careGuidePath,
  modifiedTime: careGuideUpdated,
});

const pine = "#1f3d2e";
const cranberry = "#8e2c3f";

function AiBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[rgba(31,61,46,0.25)] bg-white/85 px-3 py-1 text-xs font-semibold tracking-[0.12em] uppercase ${className}`}
      style={{ color: pine }}
    >
      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: cranberry }} />
      Care Guide · Not a vet
    </span>
  );
}

function careGuideVideoJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": careGuideAllVideos.map((video) => ({
      "@type": "VideoObject",
      name: video.title,
      description: video.description,
      thumbnailUrl: [absoluteUrl(careGuideVideoPoster(video))],
      uploadDate: video.uploadDate,
      duration: video.durationIso,
      contentUrl: absoluteUrl(careGuideVideoSrc(video)),
      url: absoluteUrl(careGuidePath + "#video-" + video.id),
    })),
  };
}

const socialLinkClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--gc-gold)] bg-white/80 px-5 text-sm font-semibold text-[var(--gc-brown-deep)] no-underline transition-colors hover:bg-[#fbf3e1]";

export default function CareGuidePage() {
  const topics = careGuideTopics();
  const page = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "The Golden Care Guide",
    description: careGuideDescription,
    url: absoluteUrl(careGuidePath),
    image: absoluteUrl(careGuideImage),
    dateModified: careGuideUpdated,
    hasPart: topics.flatMap((topic) =>
      topic.links.map((link) => ({ "@type": "WebPage", name: link.title, url: absoluteUrl(link.href) })),
    ),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <JsonLd data={page} />
      <Breadcrumbs
        currentPath={careGuidePath}
        items={[{ label: "Home", href: "/" }, { label: "Health & Care", href: "/health" }, { label: "The Golden Care Guide" }]}
      />

      {/* Hero */}
      <section
        aria-labelledby="care-guide-title"
        className="mt-4 overflow-hidden rounded-3xl border border-[var(--gc-line)] bg-gradient-to-br from-[#fbf3e1] via-[var(--gc-surface)] to-white/70 shadow-[0_6px_28px_rgba(59,42,26,0.08)]"
      >
        <div className="grid items-center gap-0 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[26rem]">
            <Image
              src={careGuideImage}
              alt="The Golden Care Guide, an AI-generated host, kneeling beside a Golden Retriever in a garden"
              fill
              priority
              sizes="(min-width: 768px) 46vw, 100vw"
              className="object-cover object-[45%_30%]"
            />
          </div>
          <div className="px-5 py-7 sm:px-8 sm:py-10 lg:px-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase" style={{ color: cranberry }}>
              Health &amp; Care
            </p>
            <h1 id="care-guide-title" className="mt-3 text-4xl leading-tight sm:text-5xl" style={{ color: pine }}>
              The Golden Care Guide
            </h1>
            <div className="mt-4">
              <AiBadge />
            </div>
            <div className="my-5 h-px w-16 bg-[var(--gc-gold)]" />
            <p className="text-lg leading-8 text-[var(--gc-brown-soft)]">
              Welcome. I’m the Golden Care Guide, and I’m here to help you explore natural care options and everyday
              wellness ideas for your Golden Retriever, from wholesome food and gentle grooming to daily walks and comfort
              as the years go by.
            </p>
            <p className="mt-4 text-base leading-7 text-[var(--gc-brown-soft)]">
              Everything here is meant to be talked over with your veterinarian, who knows your dog best. Browse the
              guides below, each drawn from Golden Chronicle’s sourced Health &amp; Care library.
            </p>
            <p className="mt-6 flex flex-wrap gap-3">
              <a
                href="#topics"
                className="inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
                style={{ background: pine }}
              >
                Explore natural care topics
              </a>
              <a href="#videos" className={socialLinkClass}>
                Short videos
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section id="topics" aria-labelledby="topics-heading" className="mt-14 scroll-mt-24">
        <h2 id="topics-heading" className="text-3xl" style={{ color: pine }}>
          Natural care topics to talk over with your vet
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Pick a topic to read the full guide. Each one explains what our sources say and when to bring a question to
          your veterinarian.
        </p>

        <nav aria-label="Care topics" className="mt-5">
          <ul className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic.id}>
                <a
                  href={`#${topic.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-sm font-semibold no-underline hover:border-[var(--gc-gold)]"
                  style={{ color: pine }}
                >
                  {topic.kicker}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 grid gap-6">
          {topics.map((topic) => (
            <section
              key={topic.id}
              id={topic.id}
              aria-labelledby={`${topic.id}-heading`}
              className="scroll-mt-24 rounded-3xl border border-[var(--gc-line)] bg-white/70 p-5 sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: cranberry }}>
                {topic.kicker}
              </p>
              <h3 id={`${topic.id}-heading`} className="mt-2 text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
                {topic.title}
              </h3>
              <p className="mt-3 max-w-3xl leading-7 text-[var(--gc-brown-soft)]">{topic.intro}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {topic.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex h-full min-h-11 flex-col rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-4 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]"
                    >
                      <span className="font-serif text-lg leading-6 text-[var(--gc-brown-deep)]">{link.title}</span>
                      <span className="mt-1.5 flex-1 text-sm leading-6 text-[var(--gc-brown-soft)]">{link.note}</span>
                      <span className="mt-3 text-sm font-semibold underline underline-offset-4" style={{ color: pine }}>
                        Read the guide <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* Short videos */}
      <section id="videos" aria-labelledby="videos-heading" className="mt-14 scroll-mt-24">
        <JsonLd data={careGuideVideoJsonLd()} />
        <p className="text-xs font-semibold tracking-[0.18em] uppercase" style={{ color: cranberry }}>
          Watch
        </p>
        <h2 id="videos-heading" className="mt-2 text-3xl" style={{ color: pine }}>
          Short videos with the Golden Care Guide
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Short, practical tips for Goldens, with captions built in so they work on mute. Tap play to watch.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-start">
          <div className="mx-auto w-full max-w-[20rem] md:mx-0">
            <CareGuideVideoPlayer video={careGuideIntroVideo} featured />
          </div>
          <ul className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {careGuideEpisodes.map((video) => (
              <li key={video.id} className="mx-auto w-full max-w-[20rem] min-[480px]:max-w-none">
                <CareGuideVideoPlayer video={video} />
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Educational only, not veterinary advice. Follow along on{" "}
          {careGuideSocial.links.map((link, index) => {
            const last = index === careGuideSocial.links.length - 1;
            const separator = index === 0 ? "" : last ? (careGuideSocial.links.length > 2 ? ", and " : " and ") : ", ";
            return (
              <span key={link.id}>
                {separator}
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--gc-accent)] underline underline-offset-4"
                >
                  {link.label}
                </a>
              </span>
            );
          })}{" "}
          ({careGuideSocial.handle}) for new shorts.
        </p>
      </section>

      {/* Disclaimer */}
      <aside
        aria-labelledby="care-guide-disclaimer-heading"
        className="mt-14 rounded-2xl border-2 bg-white/80 p-6 sm:p-8"
        style={{ borderColor: cranberry }}
      >
        <h2 id="care-guide-disclaimer-heading" className="text-2xl text-[var(--gc-brown-deep)]">
          Talk to your vet
        </h2>
        <p className="mt-3 leading-7 text-[var(--gc-brown-deep)]">
          The Golden Care Guide is an AI-generated character, not a veterinarian, and does not give veterinary advice. The
          ideas here are general information about natural care options and everyday wellness, meant to help you start a
          conversation with your veterinarian. They are not a replacement for professional veterinary care. Always check
          with your vet before changing your dog’s diet, adding a supplement, or trying a new remedy. If your Golden seems
          sick, hurt, or unwell, call your vet right away.
        </p>
      </aside>

      <p className="mt-10 text-sm leading-7 text-[var(--gc-brown-soft)]">
        <Link href="/health" className="inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          Back to Health &amp; Care
        </Link>
        <span aria-hidden="true"> · </span>
        <Link href="/library" className="inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          All guides A–Z
        </Link>
      </p>
    </div>
  );
}
