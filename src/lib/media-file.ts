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

export function extensionFor(kind: MediaKind, contentType: string) {
  if (kind === "photo") {
    return photoContentTypes[contentType as keyof typeof photoContentTypes] ?? null;
  }
  return videoContentTypes[contentType as keyof typeof videoContentTypes] ?? null;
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
        message: "Films must be 50 MB or smaller.",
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
