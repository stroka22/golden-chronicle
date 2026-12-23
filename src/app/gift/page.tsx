import type { Metadata } from "next";
import Link from "next/link";
import { EditionBook } from "@/components/digital/edition-book";
import { GiftCode } from "@/components/digital/gift-code";
import { KeepsakeCompare } from "@/components/keepsake-compare";
import { ChronicleBackBar } from "@/components/chronicle-back-bar";
import { sampleDigitalSource } from "@/lib/digital/sample";
import { hardcoverStatus } from "@/lib/hardcover/checkout";
import { Notice, buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import { getSession } from "@/lib/data";
import { checkoutReadiness } from "@/lib/digital/checkout";
import { loadMyGifts, type GiftRow } from "@/lib/digital/gift";
import { digitalEdition, formatPrice } from "@/lib/digital/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Give the Digital Edition as a gift",
  description:
    "Give a Golden owner the Golden Chronicle Digital Edition of their dog's Chronicle for " +
    formatPrice(digitalEdition.priceCents) +
    ". You get a gift code to pass on; they redeem it on their own Chronicle.",
  path: "/gift",
});

export const dynamic = "force-dynamic";

const price = formatPrice(digitalEdition.priceCents, digitalEdition.currency);

const steps = [
  { title: "Buy the gift", text: "Pay " + price + " once through Stripe. You need a free Golden Chronicle account to buy, so your gift codes stay with you." },
  { title: "Pass on the code", text: "Your gift code appears on this page right away. Send it to the Golden's owner however you like: a card, a text, or an email." },
  {
    title: "They redeem it",
    text: "The owner signs in (a free account), opens their Golden's Chronicle, goes to Digital keepsakes, and enters the code. One code unlocks the Digital Edition for one Chronicle.",
  },
];

export default async function GiftPage({ searchParams }: { searchParams: Promise<{ notice?: string; checkout?: string }> }) {
  const query = await searchParams;
  const session = await getSession();
  const signedIn = Boolean(session.supabase && session.userId);
  const ready = checkoutReadiness().ready;
  const mine: { gifts: GiftRow[]; problem: boolean } = signedIn && session.supabase ? await loadMyGifts(session.supabase) : { gifts: [], problem: false };
  const notice = query.notice ?? (query.checkout === "cancelled" ? "Checkout was cancelled. Nothing was charged." : undefined);

  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl px-4 pb-10 sm:px-8 sm:pb-14">
      <ChronicleBackBar href={signedIn ? "/dashboard" : "/memory-book"} label={signedIn ? "Your Chronicles" : "Memory Book Press"} />
      <p className={kickerClass}>A gift for a Golden owner</p>
      <h1 className="mt-3 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">Give the Digital Edition</h1>
      <div className="my-5 h-[3px] w-16 bg-gradient-to-r from-[var(--gc-gold)] to-transparent" />
      <p className="text-lg leading-8 text-[var(--gc-brown-soft)]">
        The Digital Edition turns a Golden&apos;s Chronicle into a finished keepsake. As a gift it is the same{" "}
        <span className="font-semibold text-[var(--gc-brown-deep)]">{price}</span>, paid once.
      </p>
      {notice ? (
        <div className="mt-6">
          <Notice notice={notice} />
        </div>
      ) : null}

      {signedIn && mine.gifts.length > 0 ? (
        <section aria-labelledby="my-gifts-heading" className="mt-8 rounded-3xl border border-[var(--gc-line)] bg-white/75 p-5 sm:p-6">
          <h2 id="my-gifts-heading" className="text-2xl">
            Your gift codes
          </h2>
          <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
            Send a code to the owner. They redeem it on their Chronicle&apos;s Digital keepsakes page.
          </p>
          <ul className="mt-4 grid list-none gap-4 p-0">
            {mine.gifts.map((gift) => (
              <li key={gift.code}>
                <GiftCode code={gift.code} redeemed={Boolean(gift.redeemedAt)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="gift-includes-heading" className="mt-8 overflow-hidden rounded-3xl bg-[#1F3D2E] p-5 text-[#F8F2E7] sm:p-8">
        <p className="text-xs font-semibold tracking-[0.28em] text-[#E3BD6B] uppercase">What they get</p>
        <h2 id="gift-includes-heading" className="mt-2 text-3xl text-[#F8F2E7]">
          {digitalEdition.name}
        </h2>
        <ul className="mt-5 grid list-none gap-2.5 p-0">
          {digitalEdition.includes.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-6">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rotate-45 bg-[#E3BD6B]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-[#F8F2E7]/85">The recipient needs a free Golden Chronicle account and a Chronicle for their Golden to redeem the gift.</p>
        <div className="mt-4">
          {!ready ? (
            <p className="text-sm text-[#F8F2E7]/85">Payments are not connected right now, so gifts cannot be bought today. Nothing will be charged.</p>
          ) : signedIn ? (
            <form action="/api/digital/gift/checkout" method="post" className="grid gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#E3BD6B] px-6 text-base font-semibold text-[#1F3D2E]"
              >
                Buy a gift · {price}
              </button>
              <span className="text-sm text-[#F8F2E7]/75">Secure checkout with Stripe. You come back here for the code.</span>
            </form>
          ) : (
            <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Link
                href="/login?next=/gift"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#E3BD6B] px-6 text-base font-semibold text-[#1F3D2E] no-underline"
              >
                Sign in to buy a gift · {price}
              </Link>
              <Link href="/signup?next=/gift" className="text-sm font-semibold text-[#E3BD6B] underline underline-offset-4">
                New here? Create a free account
              </Link>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="gift-preview-heading" className="mt-10 scroll-mt-32">
        <h2 id="gift-preview-heading" className="text-3xl">
          Preview the Digital Edition
        </h2>
        <p className="mt-2 text-[15px] leading-7 text-[var(--gc-brown-soft)]">
          A sample book, made from sample photographs. Tap the cover or use the arrows to turn the pages.
        </p>
        <div className="mt-5 overflow-hidden rounded-3xl border border-[var(--gc-line)]">
          <EditionBook source={sampleGiftSource()} downloadHref={null} sample preview />
        </div>
      </section>

      <KeepsakeCompare
        links={{ free: signedIn ? "/dashboard" : "/signup", digital: "#gift-includes-heading", hardcover: "/memory-book" }}
        hardcoverOpen={hardcoverStatus().open}
        id="gift-compare"
      />

      <section aria-labelledby="gift-how-heading" className="mt-10">
        <h2 id="gift-how-heading" className="text-3xl">
          How a gift works
        </h2>
        <ol className="mt-5 grid list-none gap-4 p-0">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-4">
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#8c1c3a] font-serif text-lg text-[#fcf7ee]">
                {index + 1}
              </span>
              <span>
                <span className="block font-semibold text-[var(--gc-brown-deep)]">{step.title}</span>
                <span className="block text-[15px] leading-6 text-[var(--gc-brown-soft)]">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-5 rounded-2xl bg-[#fcf7ee] px-4 py-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
          <strong className="text-[var(--gc-brown-deep)]">The recipient needs a free account and a Chronicle for their Golden</strong> to redeem the code.
          Starting one takes a minute at goldenchronicle.com/signup. The Digital Edition is built from the photographs and milestones they add, so it
          is best for someone who has started, or will start, their Golden&apos;s Chronicle.
        </p>
      </section>

      <p className="mt-10 flex flex-wrap gap-3">
        <Link href="/chronicles" className={quietButtonClass + " no-underline"}>
          What is a Chronicle?
        </Link>
        <Link href={signedIn ? "/dashboard" : "/signup"} className={buttonClass + " no-underline"}>
          {signedIn ? "Your Chronicles" : "Start a free Chronicle"}
        </Link>
      </p>
    </article>
  );
}

/** The sample Chronicle used for the gift page preview, with two sample films. */
function sampleGiftSource() {
  return {
    ...sampleDigitalSource(),
    films: [
      { id: "sample-film-1", url: "/videos/training/settle-v1.mp4", title: "Settling by the fire", date: "2019-12-24", durationSeconds: null },
      { id: "sample-film-2", url: "/videos/training/jumping-v1.mp4", title: "A very happy greeting", date: "2020-05-02", durationSeconds: null },
    ],
  };
}
