import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";
import { getSession, loadDashboard } from "@/lib/data";

export const metadata: Metadata = { title: "Make gifts: choose a Chronicle", robots: { index: false, follow: false } };

/** Picks which Chronicle's photos to use for gifts. With one Chronicle it goes straight to its gifts page. */
export default async function ChooseChronicleForGiftsPage() {
  const session = await getSession();
  if (!session.supabase || !session.userId) redirect("/login");
  const desk = await loadDashboard(session.supabase, session.userId);
  if (desk.chronicles.length === 1) redirect("/dashboard/chronicles/" + desk.chronicles[0]!.id + "/gifts");

  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl px-4 pb-12 sm:px-8">
      <ChronicleBackBar href="/dashboard" label="Your Chronicles" />
      <p className="mt-8 text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Gifts</p>
      <h1 className="mt-2 text-4xl">Make gifts</h1>
      <p className="mt-3 text-lg leading-8 text-[var(--gc-brown-soft)]">Which Golden&apos;s photos would you like to use?</p>
      {desk.chronicles.length === 0 ? (
        <p className="mt-6 text-base leading-7">
          You have not begun a Chronicle yet.{" "}
          <Link href="/dashboard/chronicles/new" className="font-semibold text-[#1F3D2E]">
            Begin a Chronicle
          </Link>{" "}
          and add photos to make gifts.
        </p>
      ) : (
        <ul className="mt-6 grid list-none gap-3 p-0 sm:grid-cols-2">
          {desk.chronicles.map((chronicle) => (
            <li key={chronicle.id}>
              <Link
                href={"/dashboard/chronicles/" + chronicle.id + "/gifts"}
                className="flex min-h-[5.5rem] items-center gap-4 rounded-2xl border border-[var(--gc-line)] bg-white/80 p-3 no-underline transition-colors hover:border-[#C4922A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F]"
              >
                {chronicle.portraitUrl ? (
                  <Image src={chronicle.portraitUrl} alt="" width={72} height={72} unoptimized className="size-16 shrink-0 rounded-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full border border-[var(--gc-gold)] font-serif text-2xl">
                    {chronicle.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-2xl text-[var(--gc-brown-deep)]">{chronicle.name}</span>
                  <span className="block text-sm font-semibold text-[#1F3D2E]">Choose photos</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
