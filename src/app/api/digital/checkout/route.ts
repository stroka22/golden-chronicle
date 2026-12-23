import { NextResponse } from "next/server";
import { checkoutReadiness, createEditionCheckout } from "@/lib/digital/checkout";
import { loadEditionAccess } from "@/lib/digital/access";
import { getVerifiedUser, loadOwnedChronicle } from "@/lib/data";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function back(chronicleId: string, notice: string) {
  const url = new URL("/dashboard/chronicles/" + chronicleId + "/digital", siteConfig.url);
  url.searchParams.set("notice", notice);
  return NextResponse.redirect(url, 303);
}

/** Starts Stripe Checkout for the $4.97 Digital Edition. Refuses plainly when checkout is not connected. */
export async function POST(request: Request) {
  const form = await request.formData();
  const chronicleId = String(form.get("chronicleId") ?? "");
  if (!uuid.test(chronicleId)) return new Response("Unknown Chronicle.", { status: 400 });
  const readiness = checkoutReadiness();
  if (!readiness.ready) {
    return back(chronicleId, "Checkout is not open yet, so nothing was charged.");
  }
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) return NextResponse.redirect(new URL("/login", siteConfig.url), 303);
  const owned = await loadOwnedChronicle(supabase, chronicleId);
  if (!owned || owned.chronicle.owner_id !== user.id) return new Response("That Chronicle could not be opened.", { status: 404 });
  const access = await loadEditionAccess(supabase, chronicleId);
  if (access.problem) return back(chronicleId, "Checkout is not open yet, so nothing was charged.");
  if (access.purchased) return back(chronicleId, "The Digital Edition is already yours for this Chronicle.");
  try {
    const session = await createEditionCheckout({ chronicleId, userId: user.id, email: user.email ?? null, origin: siteConfig.url });
    if (!session.url) throw new Error("Stripe did not return a checkout page.");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    return back(chronicleId, "Checkout could not start, and nothing was charged. Please try again later.");
  }
}
