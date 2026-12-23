import { filmPosterQuality, filmPosterSize, filmPosterTime } from "@/lib/film-poster";

const LOAD_TIMEOUT_MS = 15000;

function waitFor(target: HTMLVideoElement, event: string, timeout = LOAD_TIMEOUT_MS) {
  return new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      cleanup();
      reject(new Error("The film took too long to read."));
    }, timeout);
    const onDone = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error("The film could not be read."));
    };
    function cleanup() {
      window.clearTimeout(timer);
      target.removeEventListener(event, onDone);
      target.removeEventListener("error", onError);
    }
    target.addEventListener(event, onDone, { once: true });
    target.addEventListener("error", onError, { once: true });
  });
}

/**
 * Grabs one frame of a film as a JPEG poster (long edge up to 960 px). Returns null when the
 * browser cannot decode the film (for example HEVC in some desktop browsers), so the upload
 * still goes ahead and the owner dashboard can try again later.
 */
export async function captureFilmPoster(source: Blob | string): Promise<Blob | null> {
  if (typeof document === "undefined") return null;
  const objectUrl = typeof source === "string" ? null : URL.createObjectURL(source);
  const video = document.createElement("video");
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.preload = "auto";
  if (typeof source === "string") video.crossOrigin = "anonymous";
  try {
    const loaded = waitFor(video, "loadeddata");
    video.src = objectUrl ?? (source as string);
    await loaded;
    if (!video.videoWidth || !video.videoHeight) {
      // iPhone Safari sometimes needs a play() before it decodes a frame.
      try {
        await video.play();
        video.pause();
      } catch {
        // Fall through: the size check below decides.
      }
    }
    const target = filmPosterTime(video.duration);
    if (Math.abs(video.currentTime - target) > 0.01) {
      const seeked = waitFor(video, "seeked");
      video.currentTime = target;
      await seeked;
    }
    if (!video.videoWidth || !video.videoHeight) return null;
    const size = filmPosterSize(video.videoWidth, video.videoHeight);
    const canvas = document.createElement("canvas");
    canvas.width = size.width;
    canvas.height = size.height;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.drawImage(video, 0, 0, size.width, size.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", filmPosterQuality));
    canvas.width = 0;
    canvas.height = 0;
    // A blank or failed capture is tiny; keep only a real picture.
    return blob && blob.size > 1000 ? blob : null;
  } catch {
    return null;
  } finally {
    video.removeAttribute("src");
    video.load();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }
}
