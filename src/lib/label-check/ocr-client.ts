/** Lazy-load Tesseract only when a photo needs on-device OCR. */
export async function readLabelPhoto(file: File): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng");
  try {
    const result = await worker.recognize(file);
    return result.data.text.replace(/\s+\n/g, "\n").trim();
  } finally {
    await worker.terminate();
  }
}
