import { NextResponse } from "next/server";
import { normalizeGiftCode, redeemGift, type RedeemResult } from "@/lib/digital/gift";
import { getVerifiedUser, loadOwnedChronicle } from "@/lib/data";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const notices: Record<RedeemResult, string> = {
  redeemed: "Gift redeemed. The Digital Edition is yours for this Chronicle.",
  unknown: "That gift code was not found. Check the code and try again.",
  used: "That gift code has already been redeemed.",
  already_owned: "This Chronicle already has the Digital Edition, so the gift code was not used. You can redeem it on another Chronicle.",
  error: "The gift code could not be redeemed just now. It has not been used. Please try again later.",
};

/** Redeems a Digital Edition gift code on a Chronicle the signed-in user owns. */
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return new Response("Bad request.", { status: 400 });
  const chronicleId = String(form.get("chronicleId") ?? "");
  if (!uuid.test(chronicleId)) return new Response("Unknown Chronicle.", { status: 400 });
  const back = (notice: string) => {
    const url = new URL("/dashboard/chronicles/" + chronicleId + "/digital", siteConfig.url);
    url.searchParams.set("notice", notice);
    return NextResponse.redirect(url, 303);
  };
  const code = normalizeGiftCode(form.get("code"));
  if (!code) return back("Gift codes look like ABCD-EFGH-JKMN. Check the code and try again.");
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) return NextResponse.redirect(new URL("/login", siteConfig.url), 303);
  const owned = await loadOwnedChronicle(supabase, chronicleId);
  if (!owned || owned.chronicle.owner_id !== user.id) return new Response("That Chronicle could not be opened.", { status: 404 });
  const result = await redeemGift({ code, chronicleId, userId: user.id });
  return back(notices[result]);
}
