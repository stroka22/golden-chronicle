import Image from "next/image";
import Link from "next/link";
import { FeaturedChronicle } from "@/components/featured-chronicle";
import { HubBreadcrumbJsonLd } from "@/components/json-ld";
import { formatIsoDate, monthName, currentMonth } from "@/lib/dates";
import { loadBrowse } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { BrowseCard } from "@/lib/view-model";

export const metadata = pageMetadata({
  title: "The Golden Registry",
  description:
    "Public Chronicles of Golden Retrievers: recently registered, birthdays this month, and those held in loving memory.",
  path: "/registry",
});

function Card({ card, detail }: { card: BrowseCard; detail: string }) {
  return (
    <li>
      <Link
        href={`/registry/${card.slug}`}
        className="flex h-full gap-4 rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4 text-inherit no-underline"
      >
        {card.portraitUrl ? (
          <Image
            src={card.portraitUrl}
            alt=""
            width={96}
            height={96}
            unoptimized
            className="size-24 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-24 shrink-0 place-items-center rounded-full border border-[var(--gc-gold)] font-serif text-3xl text-[var(--gc-accent)]"
          >
            {card.name.charAt(0).toUpperCase()}
          </span>
        )}
        <span>
          <span className="block font-serif text-2xl text-[var(--gc-brown-deep)]">{card.name}</span>
          <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{detail}</span>
          {card.location ? <span className="mt-1 block text-sm text-[var(--gc-brown-soft)]">{card.location}</span> : null}
        </span>
      </Link>
    </li>
  );
}

function Shelf({
  id,
  title,
  lede,
  cards,
  detail,
}: {
  id: string;
  title: string;
  lede: string;
  cards: BrowseCard[];
  detail: (card: BrowseCard) => string;
}) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="text-3xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-[var(--gc-brown-soft)]">{lede}</p>
      {cards.length === 0 ? (
        <p className="mt-6 text-[var(--gc-brown-soft)]">No public Chronicles in this view yet.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">{cards.map((card) => <Card key={card.slug} card={card} detail={detail(card)} />)}</ul>
      )}
    </section>
  );
}

export default async function RegistryPage() {
  const configured = isSupabaseConfigured();
  const supabase = configured ? await createClient() : null;
  const month = currentMonth();
  const browse = supabase ? await loadBrowse(supabase, month) : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <HubBreadcrumbJsonLd name="The Golden Registry" path="/registry" />
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Public Chronicles</p>
      <h1 className="mt-3 text-5xl">The Golden Registry</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
        A shelf of edited life stories. Only Chronicles marked public appear here. Nothing on this page can be commented on, liked, or followed.
      </p>
      {!configured ? (
        <p className="mt-6 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-3 text-sm leading-6">
          The registry ledger is not connected in this environment yet. The shelves below stay ready.
        </p>
      ) : null}
      {browse?.error ? (
        <p className="mt-6 text-sm text-[var(--gc-brown-soft)]" role="alert">
          The registry could not be read just now.
        </p>
      ) : null}

      <FeaturedChronicle />

      <Shelf
        id="recent"
        title="Recently registered"
        lede="The latest public Chronicles, newest first. Twelve are shown."
        cards={browse?.recent ?? []}
        detail={(card) => (card.status === "in_loving_memory" ? "In Loving Memory" : "Living")}
      />
      <Shelf
        id="birthdays"
        title={`Golden birthdays in ${monthName(month)}`}
        lede="Public Chronicles whose birthday or adoption day falls in this month."
        cards={browse?.birthdays ?? []}
        detail={(card) => {
          const date = card.birthDate ? formatIsoDate(card.birthDate) : "Date kept";
          const kind = card.dateKind === "adoption" ? "Adoption day" : "Birthday";
          return `${kind} · ${date}`;
        }}
      />
      <Shelf
        id="memory"
        title="In Loving Memory"
        lede="Public Chronicles kept for Goldens who have gone ahead."
        cards={browse?.remembered ?? []}
        detail={(card) => (card.passingDate ? `Remembered ${formatIsoDate(card.passingDate)}` : "In Loving Memory")}
      />
    </div>
  );
}
