import { registryConfig } from "@/lib/config";

/** Fetches a signed photograph and returns it as a data URI for react-pdf or next/og. JPEG and PNG only. */
export async function photoDataUri(url: string) {
  if (!url) return null;
  const response = await fetch(url);
  if (!response.ok) return null;
  const type = response.headers.get("content-type")?.split(";")[0] ?? "image/jpeg";
  if (type !== "image/jpeg" && type !== "image/png") return null;
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length === 0 || bytes.length > registryConfig.maxLibraryPhotoBytes) return null;
  return "data:" + type + ";base64," + bytes.toString("base64");
}

/** Runs \`run\` over \`items\` with at most \`limit\` in flight, keeping order. */
export async function mapPool<T, R>(items: T[], limit: number, run: (item: T) => Promise<R>) {
  const results = new Array<R>(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const index = next;
      next += 1;
      const item = items[index];
      if (item === undefined) continue;
      results[index] = await run(item);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}
