import { NextResponse } from "next/server";
import { createHardcoverCheckout, hardcoverStatus } from "@/lib/hardcover/checkout";
import { hardcoverQuantity, isHardcoverSize, keepsakePageCount, parseHardcoverQuantity } from "@/lib/hardcover/products";
import { getVerifiedUser, loadKeepsakeBooks, loadOwnedChronicle } from "@/lib/data";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function back(chronicleId: string, bookId: string | null, notice: string) {
  const url = new URL("/dashboard/chronicles/" + chronicleId + "/book", siteConfig.url);
  if (bookId) url.searchParams.set("book", bookId);
  url.searchParams.set("notice", notice);
  return NextResponse.redirect(url, 303);
}

/**
 * Starts Stripe Checkout for a hardbound book. Closed unless HARDCOVER_CHECKOUT_OPEN is "true" and
 * every Stripe and database setting exists. The page count and price are worked out here from the
 * saved book; nothing about the price comes from the browser except the size and number of copies chosen.
 */
export async function POST(request: Request) {
  const form = await request.formData();
  const chronicleId = String(form.get("chronicleId") ?? "");
  const bookId = String(form.get("bookId") ?? "");
  const size = String(form.get("size") ?? "");
  const quantity = parseHardcoverQuantity(form.get("quantity"));
  if (!uuid.test(chronicleId)) return new Response("Unknown Chronicle.", { status: 400 });
  const knownBook = uuid.test(bookId) ? bookId : null;
  if (!hardcoverStatus().open) {
    return back(chronicleId, knownBook, "Printed books are not open for orders yet, so nothing was charged.");
  }
  if (!knownBook) return back(chronicleId, null, "Save your book first, then order the hardcover.");
  if (!isHardcoverSize(size)) return back(chronicleId, knownBook, "Choose 8 × 8 or 10.75 × 10.75.");
  if (quantity === null) return back(chronicleId, knownBook, "Choose between " + hardcoverQuantity.min + " and " + hardcoverQuantity.max + " copies.");
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) return NextResponse.redirect(new URL("/login", siteConfig.url), 303);
  const owned = await loadOwnedChronicle(supabase, chronicleId);
  if (!owned || owned.chronicle.owner_id !== user.id) return new Response("That Chronicle could not be opened.", { status: 404 });
  const keepsake = await loadKeepsakeBooks(supabase, chronicleId);
  if (keepsake.problem) return back(chronicleId, knownBook, "Checkout is not open yet, so nothing was charged.");
  const book = keepsake.books.find((item) => item.id === knownBook);
  if (!book) return back(chronicleId, null, "That book could not be found. Save it, then try again.");
  if (book.trimSize !== "square_8") {
    return back(chronicleId, knownBook, "Hardcover books are square. Change this book's page size to Square, save it, then order.");
  }
  const pageCount = keepsakePageCount(book.pages);
  if (book.pages.length === 0) return back(chronicleId, knownBook, "Add at least one photograph page before ordering.");
  try {
    const session = await createHardcoverCheckout({
      chronicleId,
      bookId: knownBook,
      userId: user.id,
      email: user.email ?? null,
      origin: siteConfig.url,
      size,
      pageCount,
      quantity,
    });
    if (!session.url) throw new Error("Stripe did not return a checkout page.");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    return back(chronicleId, knownBook, "Checkout could not start, and nothing was charged. Please try again later.");
  }
}
