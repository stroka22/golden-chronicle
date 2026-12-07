import Link from "next/link";
import { LiteYouTube } from "@/components/tools/lite-youtube";
import { Sources, ToolPage, panelClass } from "@/components/tools/tool-page";
import { buttonClass, quietButtonClass } from "@/components/ui";
import { leoChannelSource, youtubeEmbeddingSource } from "@/data/leo-sources";
import { leoVideos } from "@/data/leo-videos";
import { siteConfig } from "@/lib/config";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Watch YouTube Shorts about Leo, the Golden Retriever on the project’s Leo Says No channel. Choose a Short to load its player, or watch on YouTube.";
export const metadata = toolMetadata("Leo’s videos", description, "/tools/leo-videos");

export default function LeoVideosPage() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Leo’s videos",
    description,
    url: new URL("/tools/leo-videos", siteConfig.url).toString(),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: leoVideos.length,
      itemListElement: leoVideos.map((video, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: video.title,
        url: video.url,
        image: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      })),
    },
  };

  return (
    <ToolPage title="Leo’s videos" description={description} path="/tools/leo-videos" eyebrow="Leo Says No" schema={{ type: "none" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replaceAll("<", "\\u003c") }} />
      <section className={panelClass} aria-labelledby="about-leo-videos">
        <h2 id="about-leo-videos" className="text-3xl">A little time with Leo</h2>
        <p className="mt-3 leading-7">
          Leo Says No is the project’s YouTube Shorts channel about a Golden Retriever named Leo.
          This collection is for anyone who would like to watch his Shorts in one place.
          Select a play button to watch here. If a video is unavailable or cannot be embedded, use its YouTube link instead.
        </p>
        <p className="mt-3 text-sm leading-7 text-[var(--gc-brown-soft)]">
          Titles come from the supplied YouTube oEmbed records. Upload dates and view counts are not shown because they are not known.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={leoChannelSource.url} className={buttonClass}>Watch on YouTube</a>
          <Link href="/tools/leo-photos" className={quietButtonClass}>Leo’s photos</Link>
        </div>
      </section>

      <p className="rounded-xl border-l-4 border-[#9a6b22] bg-[#f6e8c9] p-4 text-sm leading-7">
        Thumbnails load from YouTube&apos;s image server; the video player loads only when you press play, using youtube-nocookie.com.
      </p>

      <section aria-labelledby="leo-shorts-heading">
        <h2 id="leo-shorts-heading" className="mb-5 text-3xl">Shorts from Leo Says No</h2>
        {leoVideos.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leoVideos.map((video) => <li key={video.id}><LiteYouTube video={video} /></li>)}
          </ul>
        ) : (
          <p className={`${panelClass} leading-7`}>
            Leo&apos;s video collection is being prepared. You can still watch Leo Says No using the YouTube channel link above.
          </p>
        )}
      </section>

      <Sources sources={[leoChannelSource, youtubeEmbeddingSource]} />
    </ToolPage>
  );
}
