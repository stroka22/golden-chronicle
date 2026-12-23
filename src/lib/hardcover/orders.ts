import { notifyOwner, nowIso } from "@/lib/owner-alerts";
import { chronicleLabel } from "@/lib/owner-alert-lookups";
import { createAdminClient } from "@/lib/supabase/admin";
import type { VerifiedHardcoverOrder } from "@/lib/hardcover/checkout";

/** Records an order Stripe confirmed as paid. Safe to call twice for one session. */
export async function recordHardcoverOrder(order: VerifiedHardcoverOrder) {
  const admin = createAdminClient();
  if (!admin) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set.");
  const { data: chronicle, error: ownerError } = await admin
    .from("chronicles")
    .select("id, owner_id")
    .eq("id", order.chronicleId)
    .maybeSingle();
  if (ownerError) throw new Error(ownerError.message);
  if (!chronicle || chronicle.owner_id !== order.userId) throw new Error("The order does not match a Chronicle owner.");
  // The book as it stands now, kept with the order. It is null if the book was deleted meanwhile.
  const { data: book, error: bookError } = await admin
    .from("keepsake_books")
    .select("id, title, years_label, dedication, trim_size, keepsake_pages(position, layout, keepsake_page_slots(photo_id, slot))")
    .eq("id", order.bookId)
    .eq("chronicle_id", order.chronicleId)
    .eq("owner_id", order.userId)
    .maybeSingle();
  if (bookError) throw new Error(bookError.message);
  const { data, error } = await admin.from("hardcover_orders").upsert(
    {
      chronicle_id: order.chronicleId,
      book_id: book ? order.bookId : null,
      user_id: order.userId,
      size: order.size,
      page_count: order.pageCount,
      extra_pages: order.extraPages,
      quantity: order.quantity,
      subtotal_cents: order.subtotalCents,
      total_cents: order.totalCents,
      currency: order.currency,
      status: "paid",
      fulfillment_status: "awaiting_print_partner",
      ship_name: order.ship.name,
      ship_line1: order.ship.line1,
      ship_line2: order.ship.line2,
      ship_city: order.ship.city,
      ship_state: order.ship.state,
      ship_postal_code: order.ship.postalCode,
      ship_country: order.ship.country,
      ship_phone: order.phone,
      email: order.email,
      book_snapshot: book ?? null,
      stripe_checkout_session_id: order.sessionId,
      stripe_payment_intent_id: order.paymentIntent,
      paid_at: new Date().toISOString(),
    },
    { onConflict: "stripe_checkout_session_id", ignoreDuplicates: true },
  ).select("id");
  if (error) throw new Error(error.message);
  // With ignoreDuplicates, only a newly inserted row comes back, so a replay never alerts twice.
  if ((data ?? []).length > 0) {
    try {
      const label = await chronicleLabel(admin, order.chronicleId);
      notifyOwner({
        type: "purchase.hardcover",
        amountCents: order.totalCents,
        currency: order.currency,
        size: order.size,
        quantity: order.quantity,
        chronicleName: label.name,
        slug: label.slug,
        shipName: order.ship.name,
        buyerEmail: order.email,
        sessionId: order.sessionId,
        at: nowIso(),
      });
    } catch (alertError) {
      console.error(alertError instanceof Error ? alertError.message : alertError);
    }
  }
}
