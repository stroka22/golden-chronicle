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
import { CareGuideGallery } from "@/components/care-guide-gallery";
import {
  careGuideAllVideos,
  careGuideIntroVideo,
  careGuideSeasonalVideos,
  careGuideVideoPoster,
  careGuideVideoSrc,
} from "@/data/care-guide-videos";

export const metadata = pageMetadata({
  title: "The Golden Care Guide: Natural Care for Your Golden",
  description: careGuideDescription,
  path: careGuidePath,
  modifiedTime: careGuideUpdated,
});

const cranberry = "#8e2c3f";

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
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-8 sm:py-10">
      <JsonLd data={page} />
      <JsonLd data={careGuideVideoJsonLd()} />
      <Breadcrumbs
        currentPath={careGuidePath}
        items={[{ label: "Home", href: "/" }, { label: "Health & Care", href: "/health" }, { label: "The Golden Care Guide" }]}
      />

      <CareGuideGallery intro={careGuideIntroVideo} topics={topics} seasonal={careGuideSeasonalVideos} />

      {/* Disclaimer */}
      <aside
        aria-labelledby="care-guide-disclaimer-heading"
        className="mt-12 rounded-2xl border-2 bg-white/80 p-5 sm:p-8"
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
        <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Follow along on{" "}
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
      </aside>

      <p className="mt-8 text-sm leading-7 text-[var(--gc-brown-soft)]">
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
