import type { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { VerifiedPurchase } from "@/lib/digital/checkout";
import { digitalEdition } from "@/lib/digital/products";
import { notifyOwner, nowIso } from "@/lib/owner-alerts";
import { buyerEmailFor, chronicleLabel } from "@/lib/owner-alert-lookups";

type SupabaseServer = NonNullable<Awaited<ReturnType<typeof createClient>>>;

export type EditionAccess = {
  purchased: boolean;
  /** Token for the private web page, once the edition is bought. */
  linkToken: string | null;
  /** "missing" until supabase/migrations/20261215170000_digital_products.sql is applied. */
  problem: "missing" | "error" | null;
};

function missingSchema(error: { code?: string; message?: string }) {
  return error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message ?? "");
}

/** What the signed-in owner has bought for this Chronicle. RLS limits both tables to the owner's rows. */
export async function loadEditionAccess(supabase: SupabaseServer, chronicleId: string): Promise<EditionAccess> {
  const [purchase, link] = await Promise.all([
    supabase
      .from("digital_purchases")
      .select("id")
      .eq("chronicle_id", chronicleId)
      .eq("product", digitalEdition.id)
      .eq("status", "paid")
      .limit(1),
    supabase.from("digital_edition_links").select("token").eq("chronicle_id", chronicleId).maybeSingle(),
  ]);
  if (purchase.error) {
    return { purchased: false, linkToken: null, problem: missingSchema(purchase.error) ? "missing" : "error" };
  }
  const purchased = (purchase.data ?? []).length > 0;
  return { purchased, linkToken: purchased ? ((link.data?.token as string | undefined) ?? null) : null, problem: null };
}

/**
 * Records a purchase Stripe confirmed as paid. Safe to call twice for one session.
 * `alert: false` records without an owner alert, used when a gift code is redeemed (the gift purchase was alerted already).
 */
export async function recordEditionPurchase(purchase: VerifiedPurchase, options: { alert?: boolean } = {}) {
  const admin = createAdminClient();
  if (!admin) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set.");
  const { data: chronicle, error: ownerError } = await admin
    .from("chronicles")
    .select("id, owner_id")
    .eq("id", purchase.chronicleId)
    .maybeSingle();
  if (ownerError) throw new Error(ownerError.message);
  if (!chronicle || chronicle.owner_id !== purchase.userId) throw new Error("The purchase does not match a Chronicle owner.");
  const { data, error } = await admin.from("digital_purchases").upsert(
    {
      chronicle_id: purchase.chronicleId,
      user_id: purchase.userId,
      product: digitalEdition.id,
      status: "paid",
      amount_cents: purchase.amountCents,
      currency: purchase.currency,
      stripe_checkout_session_id: purchase.sessionId,
      stripe_payment_intent_id: purchase.paymentIntent,
      paid_at: new Date().toISOString(),
    },
    { onConflict: "stripe_checkout_session_id", ignoreDuplicates: true },
  ).select("id");
  if (error) throw new Error(error.message);
  // With ignoreDuplicates, only a newly inserted row comes back, so a replay never alerts twice.
  if (options.alert !== false && (data ?? []).length > 0) {
    try {
      const [label, buyerEmail] = await Promise.all([
        chronicleLabel(admin, purchase.chronicleId),
        buyerEmailFor(admin, purchase.userId),
      ]);
      notifyOwner({
        type: "purchase.digital",
        amountCents: purchase.amountCents,
        currency: purchase.currency,
        chronicleName: label.name,
        slug: label.slug,
        buyerEmail,
        sessionId: purchase.sessionId,
        at: nowIso(),
      });
    } catch (alertError) {
      console.error(alertError instanceof Error ? alertError.message : alertError);
    }
  }
  const { error: linkError } = await admin
    .from("digital_edition_links")
    .upsert({ chronicle_id: purchase.chronicleId }, { onConflict: "chronicle_id", ignoreDuplicates: true });
  if (linkError) throw new Error(linkError.message);
}

/** The Chronicle behind a private edition link, only while a paid edition exists for it. */
export async function chronicleIdForEditionToken(token: string) {
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  const admin = createAdminClient();
  if (!admin) return null;
  const { data: link } = await admin.from("digital_edition_links").select("chronicle_id").eq("token", token).maybeSingle();
  const chronicleId = link?.chronicle_id as string | undefined;
  if (!chronicleId) return null;
  const { data: paid } = await admin
    .from("digital_purchases")
    .select("id")
    .eq("chronicle_id", chronicleId)
    .eq("product", digitalEdition.id)
    .eq("status", "paid")
    .limit(1);
  return (paid ?? []).length > 0 ? { admin, chronicleId } : null;
}
