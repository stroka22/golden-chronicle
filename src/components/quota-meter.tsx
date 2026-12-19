import { registryConfig } from "@/lib/config";
import { limitLabel } from "@/lib/media-file";

/** Room left in the one library: photographs (library plus earlier photos) share the photograph limit, and films have their own. */
export function QuotaMeter({ photos, videos }: { photos: number; videos: number }) {
  const photosLeft = Math.max(0, registryConfig.photoLibraryPerChronicle - photos);
  const videosLeft = Math.max(0, registryConfig.videosPerChronicle - videos);

  return (
    <div className="grid gap-3 sm:grid-cols-2" aria-label="Remaining room in this Chronicle">
      <p className="rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <span className="block font-semibold text-[var(--gc-brown-deep)]">Photographs</span>
        {photos} of {registryConfig.photoLibraryPerChronicle}. {photosLeft} remaining.
      </p>
      <p className="rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <span className="block font-semibold text-[var(--gc-brown-deep)]">Films</span>
        {videos} of {registryConfig.videosPerChronicle}. {videosLeft} remaining. Each film may be up to {limitLabel(registryConfig.maxVideoBytes).replace(" ", "\u00a0")} and 60 seconds.
      </p>
    </div>
  );
}
