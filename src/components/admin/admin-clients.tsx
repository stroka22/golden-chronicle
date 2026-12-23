"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  chronicleHasPurchase,
  easternDay,
  filterAdminChronicles,
  formatMoney,
  privacyLabel,
  statusLabel,
  type AdminChronicleRow,
  type AdminFilter,
  type AdminPurchaseRow,
  type PurchaseType,
} from "@/lib/admin-clients";
import type { AdminSubscribersData } from "@/lib/admin-subscribers";

const filters: { id: AdminFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "public", label: "Public" },
  { id: "unlisted", label: "Unlisted" },
  { id: "private", label: "Private" },
  { id: "purchased", label: "Purchased" },
];

const purchaseTypeLabel: Record<PurchaseType, string> = { digital: "Digital Edition", gift: "Gift", hardcover: "Hardbound" };

const privacyTone: Record<AdminChronicleRow["privacy"], string> = {
  public: "border-[#1F4A38] bg-[#1F4A38] text-[#F8F2E7]",
  link: "border-[#D9A441] bg-[#F0C977]/40 text-[#3B2A1A]",
  private: "border-[#6A4B2A]/40 bg-white text-[#6A4B2A]",
};

function PrivacyBadge({ privacy }: { privacy: AdminChronicleRow["privacy"] }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${privacyTone[privacy]}`}>
      {privacyLabel[privacy]}
    </span>
  );
}

function PurchaseBadges({ c }: { c: AdminChronicleRow }) {
  if (!chronicleHasPurchase(c)) return <span className="text-[#6A4B2A]">—</span>;
  const parts = [
    c.digitalPurchased ? `Digital ${c.digitalPurchased > 1 ? "×" + c.digitalPurchased : ""}`.trim() : null,
    c.giftsRedeemed ? `Gift${c.giftsRedeemed > 1 ? " ×" + c.giftsRedeemed : ""}` : null,
    c.hardcoverOrders ? `Hardbound${c.hardcoverOrders > 1 ? " ×" + c.hardcoverOrders : ""}` : null,
  ].filter(Boolean);
  return (
    <span className="inline-flex flex-wrap gap-1">
      {parts.map((p) => (
        <span key={p} className="inline-flex rounded-full border border-[#8E2C3F]/40 bg-[#8E2C3F]/10 px-2 py-0.5 text-xs font-semibold text-[#8E2C3F]">
          {p}
        </span>
      ))}
    </span>
  );
}

function EmailLink({ email }: { email: string | null }) {
  if (!email) return <span className="text-[#6A4B2A]">No email</span>;
  return (
    <a href={`mailto:${email}`} className="[overflow-wrap:anywhere] font-semibold text-[#143047] underline-offset-4 hover:underline">
      {email}
    </a>
  );
}

export function AdminClients({
  chronicles,
  purchases,
  subscribers,
}: {
  chronicles: AdminChronicleRow[];
  purchases: AdminPurchaseRow[];
  subscribers?: AdminSubscribersData;
}) {
  const [tab, setTab] = useState<"chronicles" | "purchases" | "subscribers">("chronicles");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<AdminFilter>("all");
  const shown = useMemo(() => filterAdminChronicles(chronicles, query, filter), [chronicles, query, filter]);

  const tabClass = (active: boolean) =>
    `min-h-11 flex-1 rounded-full px-4 text-sm font-semibold transition-colors sm:flex-none ${
      active ? "bg-[#1F4A38] text-[#F8F2E7]" : "text-[#1F4A38] hover:bg-[#1F4A38]/10"
    }`;

  return (
    <section className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Admin sections" className="flex gap-1 rounded-full border border-[#D9A441]/50 bg-white/70 p-1">
          <button type="button" role="tab" aria-selected={tab === "chronicles"} className={tabClass(tab === "chronicles")} onClick={() => setTab("chronicles")}>
            Chronicles <span className="opacity-80">({chronicles.length})</span>
          </button>
          <button type="button" role="tab" aria-selected={tab === "purchases"} className={tabClass(tab === "purchases")} onClick={() => setTab("purchases")}>
            Purchases <span className="opacity-80">({purchases.length})</span>
          </button>
          {subscribers ? (
            <button type="button" role="tab" aria-selected={tab === "subscribers"} className={tabClass(tab === "subscribers")} onClick={() => setTab("subscribers")}>
              Subscribers <span className="opacity-80">({subscribers.available ? subscribers.active : 0})</span>
            </button>
          ) : null}
        </div>
        <a
          href={tab === "subscribers" ? "/api/admin/subscribers/export" : "/api/admin/clients/export"}
          download
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#8E2C3F] px-5 text-sm font-semibold text-[#F8F2E7] no-underline hover:bg-[#7A2536]"
        >
          <span aria-hidden="true">↓</span> Export CSV
        </a>
      </div>

      {tab === "subscribers" && subscribers ? (
        <SubscribersPanel data={subscribers} />
      ) : tab === "chronicles" ? (
        <div role="tabpanel" className="mt-6">
          <label className="block">
            <span className="sr-only">Search Chronicles</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Golden, owner, email or location"
              className="min-h-12 w-full rounded-xl border border-[#D9A441]/60 bg-white px-4 text-base text-[#3B2A1A] placeholder:text-[#6A4B2A]/70"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter Chronicles">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${
                    active ? "border-[#1F4A38] bg-[#1F4A38] text-[#F8F2E7]" : "border-[#D9A441]/60 bg-white/70 text-[#3B2A1A]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-[#6A4B2A]" aria-live="polite">
            Showing {shown.length} of {chronicles.length} {chronicles.length === 1 ? "Chronicle" : "Chronicles"}
          </p>

          {shown.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-[#D9A441]/70 bg-white/60 p-6 text-center text-[#6A4B2A]">
              {chronicles.length === 0 ? "No Chronicles have been set up yet." : "No Chronicles match this search."}
            </p>
          ) : (
            <>
              {/* Mobile: cards */}
              <ul className="mt-3 grid gap-3 lg:hidden">
                {shown.map((c) => (
                  <li key={c.id} className="rounded-2xl border border-[#D9A441]/50 bg-white/80 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-serif text-2xl leading-tight text-[#3B2A1A]">{c.name}</p>
                        <p className="text-sm text-[#6A4B2A]">
                          {statusLabel(c.status)} · Created {easternDay(c.createdAt)}
                        </p>
                      </div>
                      <PrivacyBadge privacy={c.privacy} />
                    </div>
                    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                      <dt className="font-semibold text-[#6A4B2A]">Owner</dt>
                      <dd className="min-w-0 text-[#3B2A1A]">{c.ownerName ?? "—"}</dd>
                      <dt className="font-semibold text-[#6A4B2A]">Email</dt>
                      <dd className="min-w-0"><EmailLink email={c.ownerEmail} /></dd>
                      <dt className="font-semibold text-[#6A4B2A]">Location</dt>
                      <dd className="text-[#3B2A1A]">{c.location ?? "—"}</dd>
                      <dt className="font-semibold text-[#6A4B2A]">Media</dt>
                      <dd className="text-[#3B2A1A]">{c.photos} photos · {c.films} films</dd>
                      <dt className="font-semibold text-[#6A4B2A]">Purchases</dt>
                      <dd><PurchaseBadges c={c} /></dd>
                    </dl>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Link
                        href={`/registry/${c.slug}`}
                        className="inline-flex min-h-10 items-center rounded-full border border-[#143047] px-4 text-sm font-semibold text-[#143047] no-underline"
                      >
                        View Chronicle
                      </Link>
                      <span className="inline-flex min-h-10 items-center px-1 text-sm text-[#6A4B2A]">/{c.slug}</span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Desktop: table */}
              <div className="mt-3 hidden overflow-x-auto rounded-2xl border border-[#D9A441]/50 bg-white/80 lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#1F4A38] text-xs tracking-wide text-[#F8F2E7] uppercase">
                    <tr>
                      {["Golden", "Owner", "Email", "Location", "Privacy", "Photos", "Films", "Purchases", "Created", ""].map((h, i) => (
                        <th key={i} scope="col" className="px-3 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((c) => (
                      <tr key={c.id} className="border-t border-[#D9A441]/30 align-top">
                        <td className="px-3 py-3">
                          <Link href={`/registry/${c.slug}`} className="font-serif text-lg text-[#3B2A1A] underline-offset-4 hover:underline">{c.name}</Link>
                          <span className="block text-xs text-[#6A4B2A]">/{c.slug} · {statusLabel(c.status)}</span>
                        </td>
                        <td className="px-3 py-3">{c.ownerName ?? "—"}</td>
                        <td className="px-3 py-3"><EmailLink email={c.ownerEmail} /></td>
                        <td className="px-3 py-3">{c.location ?? "—"}</td>
                        <td className="px-3 py-3"><PrivacyBadge privacy={c.privacy} /></td>
                        <td className="px-3 py-3 tabular-nums">{c.photos}</td>
                        <td className="px-3 py-3 tabular-nums">{c.films}</td>
                        <td className="px-3 py-3"><PurchaseBadges c={c} /></td>
                        <td className="px-3 py-3 whitespace-nowrap">{easternDay(c.createdAt)}</td>
                        <td className="px-3 py-3">
                          <Link href={`/registry/${c.slug}`} className="font-semibold text-[#143047] underline-offset-4 hover:underline">View</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      ) : (
        <div role="tabpanel" className="mt-6">
          {purchases.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D9A441]/70 bg-white/60 p-8 text-center">
              <p className="font-serif text-2xl text-[#3B2A1A]">No purchases yet</p>
              <p className="mt-2 text-[#6A4B2A]">Completed Digital Editions, gifts and hardbound orders will appear here as soon as they are paid.</p>
            </div>
          ) : (
            <>
              <ul className="grid gap-3 lg:hidden">
                {purchases.map((p) => (
                  <li key={p.type + p.id} className="rounded-2xl border border-[#D9A441]/50 bg-white/80 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold text-[#3B2A1A]">{purchaseTypeLabel[p.type]}</p>
                      <p className="font-serif text-xl text-[#1F4A38]">{formatMoney(p.amountCents, p.currency)}</p>
                    </div>
                    <p className="text-sm text-[#6A4B2A]">{easternDay(p.date)} · {p.details}{p.status === "refunded" ? " · Refunded" : ""}</p>
                    <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                      <dt className="font-semibold text-[#6A4B2A]">Chronicle</dt>
                      <dd>{p.chronicleName ?? "—"}</dd>
                      <dt className="font-semibold text-[#6A4B2A]">Buyer</dt>
                      <dd>{p.buyerName ?? "—"}</dd>
                      <dt className="font-semibold text-[#6A4B2A]">Email</dt>
                      <dd className="min-w-0"><EmailLink email={p.buyerEmail} /></dd>
                    </dl>
                  </li>
                ))}
              </ul>
              <div className="hidden overflow-x-auto rounded-2xl border border-[#D9A441]/50 bg-white/80 lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#1F4A38] text-xs tracking-wide text-[#F8F2E7] uppercase">
                    <tr>
                      {["Date", "Type", "Amount", "Details", "Chronicle", "Buyer", "Buyer email", "Status"].map((h) => (
                        <th key={h} scope="col" className="px-3 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {purchases.map((p) => (
                      <tr key={p.type + p.id} className="border-t border-[#D9A441]/30 align-top">
                        <td className="px-3 py-3 whitespace-nowrap">{easternDay(p.date)}</td>
                        <td className="px-3 py-3">{purchaseTypeLabel[p.type]}</td>
                        <td className="px-3 py-3 tabular-nums">{formatMoney(p.amountCents, p.currency)}</td>
                        <td className="px-3 py-3">{p.details}</td>
                        <td className="px-3 py-3">{p.chronicleName ?? "—"}</td>
                        <td className="px-3 py-3">{p.buyerName ?? "—"}</td>
                        <td className="px-3 py-3"><EmailLink email={p.buyerEmail} /></td>
                        <td className="px-3 py-3 capitalize">{p.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}

function SubscribersPanel({ data }: { data: AdminSubscribersData }) {
  if (!data.available) {
    return (
      <div role="tabpanel" className="mt-6 rounded-2xl border border-dashed border-[#D9A441]/70 bg-white/60 p-8 text-center">
        <p className="font-serif text-2xl text-[#3B2A1A]">Email list not set up yet</p>
        <p className="mt-2 text-[#6A4B2A]">
          {data.reason === "missing"
            ? "The email_subscribers table has not been created yet. Subscribers will appear here once it is."
            : "The email list could not be loaded right now. Please try again in a minute."}
        </p>
      </div>
    );
  }
  return (
    <div role="tabpanel" className="mt-6">
      <p className="text-sm text-[#6A4B2A]">
        {data.active} active {data.active === 1 ? "subscriber" : "subscribers"}
        {data.unsubscribed ? ` · ${data.unsubscribed} unsubscribed` : ""}
      </p>
      {data.rows.length === 0 ? (
        <div className="mt-3 rounded-2xl border border-dashed border-[#D9A441]/70 bg-white/60 p-8 text-center">
          <p className="font-serif text-2xl text-[#3B2A1A]">No email subscribers yet</p>
          <p className="mt-2 text-[#6A4B2A]">Sign-ups from the Golden Owner&apos;s Weekly Note forms will appear here.</p>
        </div>
      ) : (
        <>
          <ul className="mt-3 grid gap-3 lg:hidden">
            {data.rows.map((r) => (
              <li key={r.id} className="rounded-2xl border border-[#D9A441]/50 bg-white/80 p-4">
                <p className="min-w-0 font-semibold [overflow-wrap:anywhere]"><EmailLink email={r.email} /></p>
                <div className="mt-1.5"><StatusBadge status={r.status} /></div>
                <p className="mt-1 text-sm text-[#6A4B2A]">
                  Signed up {easternDay(r.subscribedAt)}
                  {r.goldenName ? ` · ${r.goldenName}` : ""}
                </p>
                {r.sourcePath ? <p className="text-sm break-all text-[#6A4B2A]">From {r.sourcePath}</p> : null}
              </li>
            ))}
          </ul>
          <div className="mt-3 hidden overflow-x-auto rounded-2xl border border-[#D9A441]/50 bg-white/80 lg:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1F4A38] text-xs tracking-wide text-[#F8F2E7] uppercase">
                <tr>
                  {["Email", "Golden", "Status", "Signed up", "Source page"].map((h) => (
                    <th key={h} scope="col" className="px-3 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.rows.map((r) => (
                  <tr key={r.id} className="border-t border-[#D9A441]/30 align-top">
                    <td className="px-3 py-3"><EmailLink email={r.email} /></td>
                    <td className="px-3 py-3">{r.goldenName ?? "—"}</td>
                    <td className="px-3 py-3"><StatusBadge status={r.status} /></td>
                    <td className="px-3 py-3 whitespace-nowrap">{easternDay(r.subscribedAt)}</td>
                    <td className="px-3 py-3 break-all">{r.sourcePath ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: "active" | "unsubscribed" }) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        status === "active" ? "border-[#1F4A38] bg-[#1F4A38] text-[#F8F2E7]" : "border-[#6A4B2A]/40 bg-white text-[#6A4B2A]"
      }`}
    >
      {status === "active" ? "Active" : "Unsubscribed"}
    </span>
  );
}
