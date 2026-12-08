import { registryConfig } from "@/lib/config";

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

export async function preparePhotograph(file: File): Promise<PreparedPhotograph> {
  if (!file.type.startsWith("image/") && !/\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name)) {
    throw new Error("Choose a photograph from your camera roll.");
  }
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("This photograph could not be prepared. Choose a JPEG, PNG, or WebP.");
  }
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
