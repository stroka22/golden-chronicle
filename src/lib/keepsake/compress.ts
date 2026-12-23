import { registryConfig } from "@/lib/config";
import { thumbnailSize } from "@/lib/keepsake/thumbnail";
import { isHeicFile, isPhotoFile } from "@/lib/keepsake/upload-queue";

export type PreparedPhotograph = {
  blob: Blob;
  width: number;
  height: number;
  type: "image/jpeg";
  /** Small JPEG for grids, about 640px on the long edge. Null if it could not be made; the photograph is still stored. */
  thumb: Blob | null;
};

/** iPhone Safari keeps a canvas's pixels until it is garbage collected and caps total canvas memory, so shrink each one when done. */
function releaseCanvas(canvas: HTMLCanvasElement) {
  canvas.width = 0;
  canvas.height = 0;
}

function canvasBlob(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("This photograph could not be prepared."))),
      "image/jpeg",
      quality,
    );
  });
}

/** A small JPEG copy of a decoded photograph for grids and cards. Never throws: a missing thumbnail only means the grid shows the full photograph. */
export async function makeThumbnail(bitmap: ImageBitmap): Promise<Blob | null> {
  try {
    const size = thumbnailSize(bitmap.width, bitmap.height, registryConfig.thumbLongEdge);
    const canvas = document.createElement("canvas");
    canvas.width = size.width;
    canvas.height = size.height;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.imageSmoothingQuality = "high";
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size.width, size.height);
    context.drawImage(bitmap, 0, 0, size.width, size.height);
    try {
      return await canvasBlob(canvas, registryConfig.thumbQuality);
    } finally {
      releaseCanvas(canvas);
    }
  } catch {
    return null;
  }
}

/** A thumbnail made from an already stored JPEG or WebP, for photographs stored before thumbnails existed. */
export async function thumbnailFromBlob(source: Blob): Promise<Blob | null> {
  try {
    const bitmap = await createImageBitmap(source);
    try {
      return await makeThumbnail(bitmap);
    } finally {
      bitmap.close();
    }
  } catch {
    return null;
  }
}

async function decodeHeic(file: File): Promise<ImageBitmap> {
  // Only Safari decodes HEIC natively. Load the converter on demand so other visitors never download it.
  const { heicTo } = await import("heic-to");
  return heicTo({ blob: file, type: "bitmap" });
}

/** Turns any camera-roll photo, including iPhone HEIC/HEIF, into an ImageBitmap in every browser. */
export async function decodePhotograph(file: File): Promise<ImageBitmap> {
  const heic = isHeicFile(file);
  try {
    return await createImageBitmap(file);
  } catch {
    if (!heic) {
      throw new Error("Couldn't read this photo. Try a JPEG, PNG, or HEIC.");
    }
  }
  try {
    return await decodeHeic(file);
  } catch {
    throw new Error("Couldn't convert this iPhone photo. Try it as a JPEG.");
  }
}

export async function preparePhotograph(file: File): Promise<PreparedPhotograph> {
  if (!isPhotoFile(file)) {
    throw new Error("Choose a photograph from your camera roll.");
  }
  const bitmap = await decodePhotograph(file);
  try {
    let edge: number = registryConfig.photoLongEdge;
    let quality = 0.82;
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("This photograph could not be prepared.");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(bitmap, 0, 0, width, height);
      let blob: Blob;
      try {
        blob = await canvasBlob(canvas, quality);
      } finally {
        releaseCanvas(canvas);
      }
      if (blob.size <= registryConfig.maxLibraryPhotoBytes) {
        return { blob, width, height, type: "image/jpeg", thumb: await makeThumbnail(bitmap) };
      }
      quality -= 0.12;
      if (quality < 0.5) {
        edge = Math.round(edge * 0.75);
        quality = 0.72;
      }
    }
    throw new Error("That photograph is still too large after it is reduced.");
  } finally {
    bitmap.close();
  }
}
