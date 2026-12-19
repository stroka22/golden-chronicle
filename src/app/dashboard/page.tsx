import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Notice, buttonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { getSession, loadDashboard } from "@/lib/data";
import { updateDisplayName } from "@/server/actions";
import { ChronicleKeepsakes } from "@/components/chronicle-keepsakes";
import { chronicleKeepsakeLinks, KeepsakeCompare } from "@/components/keepsake-compare";
import { hardcoverStatus } from "@/lib/hardcover/checkout";
import { digitalEdition } from "@/lib/digital/products";
import { isAdminEmail } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Your Chronicles", robots: { index: false, follow: false } };

const privacyLabel = {
  private: "Private",
  link: "Secret link",
  public: "Public",
} as const;

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const params = await searchParams;
  const session = await getSession();
  if (!session.supabase || !session.userId) redirect("/login");
  const desk = await loadDashboard(session.supabase, session.userId);
  // Digital Editions already bought, keyed by Chronicle. RLS limits this to the owner's purchases.
  const ownedEditions = new Set<string>();
  if (desk.chronicles.length > 0) {
    const { data } = await session.supabase
      .from("digital_purchases")
      .select("chronicle_id")
      .in("chronicle_id", desk.chronicles.map((chronicle) => chronicle.id))
      .eq("product", digitalEdition.id)
      .eq("status", "paid");
    for (const row of data ?? []) ownedEditions.add(row.chronicle_id as string);
  }
  const hardcoverOpen = hardcoverStatus().open;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Chronicles</p>
          <h1 className="mt-3 text-5xl">Your Chronicles</h1>
          {session.email ? <p className="mt-2 text-[var(--gc-brown-soft)]">{session.email}</p> : null}
        </div>
        <form action="/auth/signout" method="post">
          <button type="submit" className={quietButtonClass}>
            Sign out
          </button>
        </form>
      </div>

      <div className="mt-6">
        <Notice notice={params.notice} />
      </div>

      <form action={updateDisplayName} className="mt-8 max-w-xl rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5">
        <label className={labelClass} htmlFor="display_name">
          Your name
          <input
            id="display_name"
            name="display_name"
            maxLength={80}
            defaultValue={desk.displayName ?? ""}
            className={inputClass}
          />
          <span className="font-normal text-[var(--gc-brown-soft)]">Kept for you. It is not printed on a public Chronicle.</span>
        </label>
        <button type="submit" className={`${quietButtonClass} mt-4`}>
          Save name
        </button>
      </form>

      {isAdminEmail(session.email) ? (
        <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">
          <Link href="/admin" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Admin: clients &amp; purchases
          </Link>
        </p>
      ) : null}

      <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <Link href="/dashboard/password" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          Change password
        </Link>
      </p>

      {desk.chronicles.length > 0 ? (
        <Link
          href={
            desk.chronicles.length === 1
              ? "/dashboard/chronicles/" + desk.chronicles[0]!.id + "/gifts"
              : "/dashboard/gifts"
          }
          className="mt-8 flex min-h-[4.5rem] items-center justify-between gap-4 rounded-2xl border border-[#1F3D2E] bg-[#1F3D2E] px-5 py-3 text-[#F8F2E7] no-underline transition-colors hover:bg-[#18322A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F]"
        >
          <span className="min-w-0">
            <span className="block font-serif text-2xl">Make gifts</span>
            <span className="block text-sm text-[#E3BD6B]">
              {desk.chronicles.length === 1
                ? "Gifts like mugs, blankets, pillows, puzzles and calendars from " + desk.chronicles[0]!.name + "'s photos"
                : "Gifts like mugs, blankets, pillows, puzzles and calendars from your Golden's photos"}
            </span>
          </span>
          <span aria-hidden="true" className="text-2xl text-[#E3BD6B]">›</span>
        </Link>
      ) : null}

      <div className="mt-10 flex items-center justify-between gap-4">
        <h2 className="text-3xl">Chronicles</h2>
        <Link href="/dashboard/chronicles/new" className={`${buttonClass} no-underline`}>
          Begin a Chronicle
        </Link>
      </div>

      <p className="mt-3 text-sm font-semibold text-[var(--gc-brown-deep)]">A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.</p>

      {desk.chronicles.length === 0 ? (
        <p className="mt-6 text-lg leading-8 text-[var(--gc-brown-soft)]">You have not begun a Chronicle yet.</p>
      ) : (
        <ul id="your-chronicles" className="mt-6 grid scroll-mt-20 gap-4">
          {desk.chronicles.map((chronicle) => (
            <li key={chronicle.id} className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4">
              <div className="flex flex-wrap items-center gap-4">
              {chronicle.portraitUrl ? (
                <Image src={chronicle.portraitUrl} alt="" width={72} height={72} unoptimized className="size-16 rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="grid size-16 place-items-center rounded-full border border-[var(--gc-gold)] font-serif text-2xl">
                  {chronicle.name.charAt(0).toUpperCase()}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-serif text-2xl">{chronicle.name}</p>
                <p className="text-sm text-[var(--gc-brown-soft)]">
                  {privacyLabel[chronicle.privacy]}
                  {chronicle.location ? ` · ${chronicle.location}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/registry/${chronicle.slug}`} className={`${quietButtonClass} no-underline`}>
                  Open
                </Link>
                <Link href={`/dashboard/chronicles/${chronicle.id}/book`} className={`${quietButtonClass} no-underline`}>
                  Book
                </Link>
                <Link href={`/dashboard/chronicles/${chronicle.id}`} className={`${buttonClass} no-underline`}>
                  Edit
                </Link>
              </div>
              </div>
              <ChronicleKeepsakes
                chronicleId={chronicle.id}
                name={chronicle.name}
                editionOwned={ownedEditions.has(chronicle.id)}
                hardcoverOpen={hardcoverOpen}
              />
            </li>
          ))}
        </ul>
      )}
      {desk.chronicles.length > 0 ? (
        <KeepsakeCompare
          links={
            desk.chronicles.length === 1
              ? chronicleKeepsakeLinks(desk.chronicles[0]!.id)
              : { free: "#your-chronicles", digital: "#your-chronicles", hardcover: "#your-chronicles" }
          }
          hardcoverOpen={hardcoverOpen}
          heading={desk.chronicles.length === 1 ? "Compare the three keepsakes" : "Compare the three keepsakes, then choose a Chronicle above"}
          id="dashboard-compare"
        />
      ) : null}
    </div>
  );
}
