import type { TrainingVideo } from "@/content/training-videos";

/**
 * A short AI-generated training video for a library guide.
 * Native controls, a poster, and no autoplay. The 16:9 box is reserved by
 * aspect-ratio, so nothing shifts while the poster loads.
 */
export function TrainingVideoPlayer({ video, label = "Training video" }: { video: TrainingVideo; label?: string }) {
  return (
    <figure className="my-8 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-3 sm:p-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[var(--gc-accent)]">
        <video
          className="absolute inset-0 h-full w-full object-contain"
          controls
          playsInline
          preload="metadata"
          poster={`/videos/training/posters/${video.id}.jpg`}
          aria-label={`${label}: ${video.title}`}
        >
          <source src={`/videos/training/${video.id}.mp4`} type="video/mp4" />
          Your browser can&rsquo;t play this video. The steps are written out below.
        </video>
      </div>
      <figcaption className="px-1 pt-3 pb-1">
        <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="font-serif text-xl text-[var(--gc-brown-deep)]">
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">{label}</span>
            <span aria-hidden="true" className="px-2 text-[var(--gc-gold)]">
              ·
            </span>
            {video.title}
          </span>
          <span className="text-sm text-[var(--gc-brown-soft)]">
            <span className="sr-only">Length </span>
            {video.duration}
          </span>
        </p>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          AI-generated training video that shows the steps from this guide. Captions are built in, so it works on mute.
        </p>
        <details className="mt-2 text-sm leading-6 text-[var(--gc-brown-deep)]">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4">
            Read the narration
          </summary>
          <p className="mt-1 space-y-1">
            {video.narration.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </details>
      </figcaption>
    </figure>
  );
}
