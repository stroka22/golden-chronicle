import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Notice, quietButtonClass } from "@/components/ui";
import { getVerifiedUser } from "@/lib/data";
import { createAdminClient } from "@/lib/supabase/admin";
import { isHardcoverAdmin } from "@/lib/hardcover/admin";
import { dollars, hardcoverSize, isHardcoverSize } from "@/lib/hardcover/products";
import { rpiConfig } from "@/lib/hardcover/rpi";
import { sendToPrinter } from "./actions";

export const metadata: Metadata = { title: "Hardbound print orders", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Row = {
  id: string;
  created_at: string;
  size: string;
  page_count: number;
  quantity: number | null;
  total_cents: number;
  status: string;
  fulfillment_status: string;
  ship_name: string;
  ship_city: string;
  ship_state: string;
  rpi_order_id?: string | null;
  rpi_status?: string | null;
  rpi_attempts?: number | null;
  rpi_last_error?: string | null;
  rpi_last_event?: string | null;
  tracking?: { number: string | null; url: string | null }[] | null;
};

const statusLabel: Record<string, string> = {
  awaiting_print_partner: "Waiting to send",
  submitting: "Sending…",
  submit_failed: "Send failed",
  submitted: "At the printer",
  print_failed: "Printer problem",
  shipped: "Shipped",
  cancelled: "Cancelled",
};
const sendable = new Set(["awaiting_print_partner", "submit_failed", "submitting"]);

function when(value: string) {
  return new Date(value).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET";
}

export default async function PrintOrdersPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const { user } = await getVerifiedUser();
  if (!user || !isHardcoverAdmin(user.email)) notFound();
  const params = await searchParams;
  const admin = createAdminClient();
  const configured = rpiConfig().ready;
  let rows: Row[] = [];
  let loadError: string | null = null;
  if (admin) {
    // select("*") keeps the page working before the RPI columns migration is applied.
    const { data, error } = await admin.from("hardcover_orders").select("*").order("created_at", { ascending: false }).limit(100);
    if (error) loadError = error.message;
    rows = (data ?? []) as Row[];
  } else {
    loadError = "The service role key is not set here.";
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <p className="text-sm"><Link href="/dashboard" className="underline">Your Chronicles</Link></p>
      <h1 className="mt-3 text-4xl">Hardbound print orders</h1>
      <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
        Paid books and where they stand at RPI Print. {configured ? "RPI is connected; paid orders are sent automatically." : "RPI is not connected yet (no RPI_API_KEY), so orders wait here."}
      </p>
      {params.notice ? <div className="mt-4"><Notice notice={noticeText(params.notice)} /></div> : null}
      {loadError ? <div className="mt-4"><Notice notice={loadError} /></div> : null}
      {rows.length === 0 && !loadError ? <p className="mt-8 rounded-2xl border border-[var(--gc-line)] bg-white p-6 text-[var(--gc-brown-soft)]">No hardbound orders yet.</p> : null}
      <ul className="mt-6 grid gap-4">
        {rows.map((row) => {
          const size = isHardcoverSize(row.size) ? hardcoverSize(row.size).short : row.size;
          return (
            <li key={row.id} className="rounded-2xl border border-[var(--gc-line)] bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-[var(--gc-brown-deep)]">{row.ship_name} · {row.ship_city}, {row.ship_state}</p>
                <span className="rounded-full bg-[var(--gc-gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--gc-brown-deep)]">{statusLabel[row.fulfillment_status] ?? row.fulfillment_status}</span>
              </div>
              <p className="mt-1 text-sm text-[var(--gc-brown-soft)]">
                {when(row.created_at)} · {size} · {row.page_count} pages · {row.quantity ?? 1} {(row.quantity ?? 1) === 1 ? "copy" : "copies"} · {dollars(row.total_cents)}{row.status === "refunded" ? " · refunded" : ""}
              </p>
              <dl className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                <div><dt className="inline text-[var(--gc-brown-soft)]">RPI order: </dt><dd className="inline break-all">{row.rpi_order_id ?? "—"}{row.rpi_status ? " (" + row.rpi_status + ")" : ""}</dd></div>
                <div><dt className="inline text-[var(--gc-brown-soft)]">Last event: </dt><dd className="inline">{row.rpi_last_event ?? "—"}</dd></div>
                {row.tracking && row.tracking.length > 0 ? (
                  <div className="sm:col-span-2"><dt className="inline text-[var(--gc-brown-soft)]">Tracking: </dt><dd className="inline">
                    {row.tracking.map((pkg, index) => pkg.url ? <a key={index} href={pkg.url} className="mr-2 underline" rel="noreferrer" target="_blank">{pkg.number ?? "track"}</a> : <span key={index} className="mr-2">{pkg.number}</span>)}
                  </dd></div>
                ) : null}
                {row.rpi_last_error ? <div className="sm:col-span-2 text-[var(--gc-accent)]"><dt className="inline">Problem: </dt><dd className="inline">{row.rpi_last_error}</dd></div> : null}
              </dl>
              {configured && sendable.has(row.fulfillment_status) && !row.rpi_order_id && row.status === "paid" ? (
                <form action={sendToPrinter} className="mt-3">
                  <input type="hidden" name="orderId" value={row.id} />
                  <button type="submit" className={quietButtonClass}>Send to printer{row.rpi_attempts ? " again" : ""}</button>
                </form>
              ) : null}
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function noticeText(notice: string) {
  switch (notice) {
    case "sent": return "Sent to RPI Print.";
    case "failed": return "Sending failed; the problem is shown on the order.";
    case "already_sent": return "That order is already at RPI.";
    case "busy": return "That order is being sent right now.";
    case "not_configured": return "RPI is not connected yet.";
    default: return "Nothing to send for that order.";
  }
}
