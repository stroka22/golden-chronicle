import { registryConfig } from "@/lib/config";
import { isHeicFile, isPhotoFile } from "@/lib/keepsake/upload-queue";

export type PreparedPhotograph = {
  blob: Blob;
  width: number;
  height: number;
  type: "image/jpeg";
};

function canvasBlob(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("This photograph could not be prepared."))),
      "image/jpeg",
      quality,
    );
  });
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
      const blob = await canvasBlob(canvas, quality);
      if (blob.size <= registryConfig.maxLibraryPhotoBytes) {
        return { blob, width, height, type: "image/jpeg" };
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
