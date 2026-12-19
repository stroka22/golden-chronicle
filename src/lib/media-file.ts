import {
  photoContentTypes,
  registryConfig,
  videoContentTypes,
  type MediaKind,
} from "@/lib/config";

export type MediaRegistration = {
  chronicleId: string;
  mediaId: string;
  kind: MediaKind;
  ext: string;
  caption: string;
  byteSize: number;
  durationSeconds: number | null;
  eventId: string | null;
};

export type CheckedMedia =
  | {
      ok: true;
      kind: MediaKind;
      ext: string;
      byteSize: number;
      durationSeconds: number | null;
    }
  | { ok: false; message: string };

const MEBIBYTE = 1024 * 1024;

/** "200 MB", "50 MB": a size limit written the way the upload copy says it. */
export function limitLabel(bytes: number) {
  return `${Math.round(bytes / MEBIBYTE)} MB`;
}

/**
 * A file's size in MB for messages. Whole numbers stay whole ("62 MB"); otherwise one decimal.
 * A file just over a limit never rounds down to the limit ("200.1 MB", not "200 MB").
 */
export function formatMegabytes(bytes: number, overLimit?: number) {
  const mb = bytes / MEBIBYTE;
  let text = Number.isInteger(Math.round(mb * 10) / 10) && Math.abs(mb - Math.round(mb)) < 0.05
    ? String(Math.round(mb))
    : mb.toFixed(1);
  if (overLimit != null && bytes > overLimit && Number(text) <= overLimit / MEBIBYTE) {
    text = (Math.ceil(mb * 10) / 10).toFixed(1);
  }
  return `${text} MB`;
}

export function filmTooLargeMessage(byteSize: number) {
  return `${formatMegabytes(byteSize, registryConfig.maxVideoBytes)} — films must be ${limitLabel(registryConfig.maxVideoBytes)} or smaller.`;
}

export function extensionFor(kind: MediaKind, contentType: string) {
  if (kind === "photo") {
    return photoContentTypes[contentType as keyof typeof photoContentTypes] ?? null;
  }
  return videoContentTypes[contentType as keyof typeof videoContentTypes] ?? null;
}

const extensionTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  mp4: "video/mp4",
  m4v: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
};

/** Some phones and file apps hand over a file with no type. Fall back to its extension. */
export function contentTypeFor(file: { type: string; name: string }) {
  if (file.type) return file.type;
  const ext = file.name.includes(".") ? file.name.split(".").pop()!.toLowerCase() : "";
  return extensionTypes[ext] ?? "";
}

export function checkMediaMetadata(input: {
  contentType: string;
  byteSize: number;
  durationSeconds?: number | null;
}): CheckedMedia {
  const photoExt = photoContentTypes[input.contentType as keyof typeof photoContentTypes];
  const videoExt = videoContentTypes[input.contentType as keyof typeof videoContentTypes];

  if (photoExt) {
    if (input.byteSize <= 0 || input.byteSize > registryConfig.maxPhotoBytes) {
      return {
        ok: false,
        message: "Photographs must be 50 MB or smaller.",
      };
    }
    return {
      ok: true,
      kind: "photo",
      ext: photoExt,
      byteSize: input.byteSize,
      durationSeconds: null,
    };
  }

  if (videoExt) {
    if (input.byteSize <= 0 || input.byteSize > registryConfig.maxVideoBytes) {
      return {
        ok: false,
        message: input.byteSize > 0 ? filmTooLargeMessage(input.byteSize) : "That film is empty.",
      };
    }
    const duration = input.durationSeconds;
    if (duration == null || !Number.isFinite(duration) || duration <= 0) {
      return {
        ok: false,
        message: "That film could not be read. Try an MP4, WebM, or MOV.",
      };
    }
    if (duration > registryConfig.maxVideoSeconds + 0.05) {
      return {
        ok: false,
        message: "Films must be 60 seconds or shorter.",
      };
    }
    const stored = Math.min(
      registryConfig.maxVideoSeconds,
      Math.round(duration * 10) / 10,
    );
    return {
      ok: true,
      kind: "video",
      ext: videoExt,
      byteSize: input.byteSize,
      durationSeconds: stored,
    };
  }

  return {
    ok: false,
    message: "Use a JPEG, PNG, WebP, or GIF photograph, or an MP4, WebM, or MOV film.",
  };
}

export function readVideoDuration(file: File) {
  return new Promise<number>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      const duration = video.duration;
      URL.revokeObjectURL(url);
      resolve(duration);
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read the film."));
    };
    video.src = url;
  });
}
