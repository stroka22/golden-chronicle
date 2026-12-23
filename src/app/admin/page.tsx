import type { Metadata } from "next";
import Link from "next/link";
import { AdminClients } from "@/components/admin/admin-clients";
import { requireAdminPage } from "@/lib/admin-auth";
import { formatMoney, loadAdminClients, type AdminSummary } from "@/lib/admin-clients";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadAdminSubscribers, type AdminSubscribersData } from "@/lib/admin-subscribers";

export const metadata: Metadata = {
  title: "Client directory",
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

function Kpi({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div className="rounded-2xl border border-[#D9A441]/50 bg-white/80 p-3 sm:p-4">
      <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[#6A4B2A] uppercase sm:text-xs">{label}</p>
      <p className="mt-1 font-serif text-3xl leading-none text-[#1F4A38] sm:text-4xl">{value}</p>
      {note ? <p className="mt-1.5 text-xs leading-snug text-[#6A4B2A]">{note}</p> : null}
    </div>
  );
}

function SummaryGrid({ s }: { s: AdminSummary }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Kpi label="Chronicles" value={s.totalChronicles} note={`${s.publicChronicles} public · ${s.unlistedChronicles} unlisted · ${s.privateChronicles} private`} />
      <Kpi label="Owners" value={s.uniqueOwners} note="Unique Chronicle owners" />
      <Kpi label="Digital Editions" value={s.digitalSold} note={`${s.giftsSold} ${s.giftsSold === 1 ? "gift" : "gifts"} sold`} />
      <Kpi label="Revenue" value={formatMoney(s.revenueCents)} note={`${s.hardcoverOrders} hardbound ${s.hardcoverOrders === 1 ? "order" : "orders"}`} />
    </div>
  );
}

export default async function AdminPage() {
  await requireAdminPage();
  const admin = createAdminClient();
  let data = null;
  let problem: string | null = null;
  let subscribers: AdminSubscribersData = { available: false, reason: "error" };
  if (!admin) {
    problem = "The server database key is not configured, so the directory cannot load.";
  } else {
    try {
      data = await loadAdminClients(admin);
      subscribers = await loadAdminSubscribers(admin);
    } catch {
      problem = "The directory could not be loaded right now. Please try again in a minute.";
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-[#6A4B2A] uppercase">Private admin</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Clients &amp; Purchases</h1>
          <p className="mt-2 max-w-2xl text-[#6A4B2A]">
            Every Chronicle, its owner&apos;s contact details, and every completed purchase. Only you can see this page.
          </p>
        </div>
        <Link href="/dashboard" className="text-sm font-semibold text-[#143047] underline underline-offset-4">
          Back to dashboard
        </Link>
      </div>

      {problem || !data ? (
        <p role="alert" className="mt-8 rounded-2xl border border-[#8E2C3F]/40 bg-white/80 p-5 text-[#8E2C3F]">
          {problem}
        </p>
      ) : (
        <>
          <SummaryGrid s={data.summary} />
          <AdminClients chronicles={data.chronicles} purchases={data.purchases} subscribers={subscribers} />
        </>
      )}
    </div>
  );
}
