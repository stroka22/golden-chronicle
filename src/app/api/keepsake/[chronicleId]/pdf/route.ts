import { registryConfig } from "@/lib/config";
import { buildKeepsakeSheets } from "@/lib/keepsake/pdf-sheets";
import { pdfFilename, pdfResponse, renderKeepsakePdf } from "@/lib/keepsake/render-pdf";
import { getVerifiedUser, loadKeepsakeBooks, loadOwnedChronicle } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function dataUri(url: string) {
  const response = await fetch(url);
  if (!response.ok) return null;
  const type = response.headers.get("content-type")?.split(";")[0] ?? "image/jpeg";
  if (type !== "image/jpeg" && type !== "image/png") return null;
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length === 0 || bytes.length > registryConfig.maxLibraryPhotoBytes) return null;
  return `data:${type};base64,${bytes.toString("base64")}`;
}

async function mapPool<T, R>(items: T[], limit: number, run: (item: T) => Promise<R>) {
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

export async function GET(request: Request, context: { params: Promise<{ chronicleId: string }> }) {
  const { chronicleId } = await context.params;
  const bookId = new URL(request.url).searchParams.get("book");
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) {
    return new Response("Sign in to download this book.", { status: 401 });
  }
  const owned = await loadOwnedChronicle(supabase, chronicleId);
  if (!owned || owned.chronicle.owner_id !== user.id) {
    return new Response("That book could not be opened.", { status: 404 });
  }
  const keepsake = await loadKeepsakeBooks(supabase, chronicleId);
  const book = keepsake.books.find((item) => item.id === bookId) ?? keepsake.books[0];
  if (!book) {
    return new Response("Save the book before downloading it.", { status: 404 });
  }
  const sources = await mapPool(owned.photos, 4, async (photo) => ({
    id: photo.id,
    src: await dataUri(photo.url),
    caption: photo.caption,
    milestone: photo.milestone,
  }));
  const byId = new Map(sources.map((photo) => [photo.id, photo]));
  const sheets = buildKeepsakeSheets({
    title: book.title,
    yearsLabel: book.yearsLabel,
    dedication: book.dedication,
    pages: book.pages,
    photo: (id) => byId.get(id) ?? null,
  });
  const buffer = await renderKeepsakePdf(book.trimSize, sheets);
  return pdfResponse(buffer, pdfFilename(book.title));
}
