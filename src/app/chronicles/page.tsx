import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandSeal } from "@/components/brand-seal";
import { HubBreadcrumbJsonLd, JsonLd, faqLd } from "@/components/json-ld";
import { buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import { digitalEdition, formatPrice } from "@/lib/digital/products";
import { hardcoverStatus } from "@/lib/hardcover/checkout";
import { dollars, hardcoverSizes, hardcoverTerms } from "@/lib/hardcover/products";
import { getSession } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Golden Chronicles: a keepsake for every Golden",
  absoluteTitle: true,
  description:
    "A Chronicle is the life story of one Golden Retriever: milestones, photos, films, and keepsakes. A free Chronicle to keep all your Golden&apos;s records and memories in one safe place. The Digital Edition is $4.97, with a printed hardbound book too.",
  path: "/chronicles",
});

const cranberryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[#8c1c3a] px-6 text-center text-base font-semibold text-[#fcf7ee] no-underline shadow-[0_6px_18px_rgba(140,28,58,0.25)] transition-colors hover:bg-[#721530]";
const quietOnCream = quietButtonClass + " bg-white/60 px-6 no-underline";
const solid = buttonClass + " mt-6 no-underline";
const outline = quietButtonClass + " mt-6 no-underline";

const inside = [
  {
    title: "A timeline of firsts",
    text: "Gotcha Day, the first swim, birthdays, vet milestones, and the long happy middle. Each one is dated and can carry a photograph and a caption.",
  },
  {
    title: "Photos and short films",
    text: "Keep your library of photographs and short films in one place, with a main photo for the cover.",
  },
  {
    title: "Meet your Golden",
    text: "A personality page in your own words: favorite toys, funny habits, and what a normal day looks like.",
  },
  {
    title: "Private care notes",
    text: "A health and eating plan, vet visits, and a weight log. These stay private to you and are never published or shared.",
  },
];

const steps = [
  { title: "Create a free account", text: "Enter your email and choose a password. If you forget it, we email you a code." },
  { title: "Start a Chronicle", text: "Add your Golden’s name, a main photo, and the first milestones. Add more whenever you like." },
  { title: "Keep it, share it, or print it", text: "Choose who can see it, then download keepsakes or make a book." },
];

const freePieces = [
  "Your account and as many Chronicles as you need, one dog each",
  "The full Chronicle: timeline, photos, films, and personality page",
  "A keepsake book you design, with a free PDF to download",
  "A printable milestone poster",
  "Phone wallpapers from your own photos",
];

const faqs = [
  {
    question: "Is a Chronicle free?",
    answer:
      "Yes. Creating an account, building a Chronicle, the keepsake PDF, the milestone poster, and phone wallpapers are free. The Digital Edition ($4.97) and the printed hardbound book are optional paid keepsakes.",
  },
  {
    question: "Do I need a password?",
    answer: "Yes, you choose one when you create your account. If you forget it, or have not set one yet, we can email you a 6-digit code that signs you in.",
  },
  {
    question: "Who can see my Chronicle?",
    answer:
      "You choose. A Chronicle can be private, shared with anyone you send a secret link to, or listed in the public registry. Health and care notes are always private to you.",
  },
  {
    question: "Can I make more than one Chronicle?",
    answer: "Yes. One account can hold several Chronicles, one dog each.",
  },
];

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 text-[#2f5d46]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4 10.5 4 4 8-9" />
    </svg>
  );
}

export default async function ChroniclesPage() {
  const signedIn = Boolean((await getSession()).userId);
  const hardcoverOpen = hardcoverStatus().open;

  return (
    <div>
      <HubBreadcrumbJsonLd name="Chronicles" path="/chronicles" />
      <JsonLd data={faqLd(faqs)} />

      <section
        aria-labelledby="chronicles-hero-heading"
        className="relative overflow-hidden border-b border-[var(--gc-line)] bg-[radial-gradient(ellipse_at_top_right,rgba(217,164,65,0.18),transparent_60%)]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:py-16">
          <div>
            <p className={kickerClass}>Golden Chronicles</p>
            <h1
              id="chronicles-hero-heading"
              className="mt-3 text-[2.3rem] leading-[1.08] text-balance text-[var(--gc-brown-deep)] sm:text-5xl lg:text-[3.4rem]"
            >
              Every chapter of your Golden’s life, kept in one place
            </h1>
            <div className="my-5 h-[3px] w-16 bg-gradient-to-r from-[var(--gc-gold)] to-transparent" />
            <p className="max-w-xl text-[1.05rem] leading-7 text-[var(--gc-brown-soft)] sm:text-lg sm:leading-8">
              A Chronicle is the life story of one Golden Retriever: the dated milestones, the photographs and films, and the
              things that make them who they are. A free Chronicle to keep all your Golden&apos;s records and memories in one safe place. Turn it into keepsakes whenever you like.
            </p>
            <p className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <Link href={signedIn ? "/dashboard" : "/signup"} className={cranberryButton}>
                {signedIn ? "Your Chronicles" : "Create your Chronicle"}
              </Link>
              <Link href="#whats-included" className={quietOnCream}>
                See what’s included
              </Link>
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">Your email and a password. The Digital Edition and hardbound book are optional keepsakes.</p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <figure className="w-full max-w-sm">
              <div className="relative rounded-2xl border-2 border-[rgba(217,164,65,0.35)] bg-white/80 p-3 shadow-[0_10px_30px_rgba(59,42,26,0.14)]">
                <Image
                  src="/sample/keepsake/01.jpg"
                  alt="A sample Chronicle cover: a Golden Retriever photograph with the name Barley"
                  width={880}
                  height={587}
                  priority
                  sizes="(min-width: 1024px) 384px, 90vw"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-center gap-3 px-1 pb-1">
                  <BrandSeal size="bar" />
                  <div>
                    <p className="font-serif text-2xl leading-none text-[var(--gc-brown-deep)]">Barley</p>
                    <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                      A Golden Chronicle
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className="mt-3 text-center text-sm leading-6 text-[var(--gc-brown-soft)]">
                A sample Chronicle. Barley is an example, not a registered dog.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="inside-heading" id="whats-included" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-10 sm:px-8">
        <p className={kickerClass}>What a Chronicle is</p>
        <h2 id="inside-heading" className="mt-3 text-3xl sm:text-4xl">
          A life story, not a profile
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          One Golden, one Chronicle. A place to keep the photos, stories, milestones, and records.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {inside.map((item) => (
            <li key={item.title} className="rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6">
              <h3 className="text-2xl text-[var(--gc-brown-deep)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--gc-brown-soft)]">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--gc-brown-soft)]">
          You decide who sees it: keep it private, share it with a secret link, or list it in the public registry. One account
          can hold several Chronicles, one dog each.
        </p>
      </section>

      <section aria-labelledby="how-heading" className="border-y border-[var(--gc-line)] bg-[rgba(217,164,65,0.08)]">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
          <p className={kickerClass}>How it works</p>
          <h2 id="how-heading" className="mt-3 text-3xl sm:text-4xl">
            Three steps, and the first is free
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-6">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#2f5d46] font-serif text-lg text-[#fcf7ee]" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-xl text-[var(--gc-brown-deep)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--gc-brown-soft)]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="keepsakes-heading" className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
        <p className={kickerClass}>Keepsakes</p>
        <h2 id="keepsakes-heading" className="mt-3 text-3xl sm:text-4xl">
          A free Chronicle to keep all your Golden&apos;s records and memories in one safe place. Add a keepsake when you want one.
        </h2>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <article className="flex flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2f5d46] uppercase">Free</p>
            <h3 className="mt-2 text-2xl text-[var(--gc-brown-deep)]">Your Chronicle</h3>
            <p className="mt-1 font-serif text-3xl text-[var(--gc-brown-deep)]">$0</p>
            <ul className="mt-4 flex-1 space-y-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
              {freePieces.map((piece) => (
                <li key={piece} className="flex gap-2">
                  <Check />
                  <span>{piece}</span>
                </li>
              ))}
            </ul>
            <Link href={signedIn ? "/dashboard" : "/signup"} className={solid}>
              {signedIn ? "Your Chronicles" : "Create your Chronicle"}
            </Link>
          </article>

          <article className="flex flex-col rounded-2xl border-2 border-[var(--gc-gold)] bg-white/80 p-6 shadow-[0_4px_20px_rgba(59,42,26,0.08)]">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8c1c3a] uppercase">Digital</p>
            <h3 className="mt-2 text-2xl text-[var(--gc-brown-deep)]">{digitalEdition.name}</h3>
            <p className="mt-1 font-serif text-3xl text-[var(--gc-brown-deep)]">{formatPrice(digitalEdition.priceCents)}</p>
            <ul className="mt-4 flex-1 space-y-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
              {digitalEdition.includes.map((piece) => (
                <li key={piece} className="flex gap-2">
                  <Check />
                  <span>{piece}</span>
                </li>
              ))}
            </ul>
            <Link href={signedIn ? "/dashboard" : "/signup"} className={solid}>
              {signedIn ? "Your Chronicles" : "Start a Chronicle"}
            </Link>
            <p className="mt-2 text-xs leading-5 text-[var(--gc-brown-soft)]">
              You buy it from your own Chronicle once it is started.{" "}
              <Link href="/gift" className="font-semibold text-[var(--gc-accent)]">
                Or give it as a gift
              </Link>
              .
            </p>
          </article>

          <article className="flex flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">Printed</p>
            <h3 className="mt-2 text-2xl text-[var(--gc-brown-deep)]">Hardbound book</h3>
            <p className="mt-1 font-serif text-3xl text-[var(--gc-brown-deep)]">From {dollars(hardcoverSizes[0].priceCents)}</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
              {hardcoverSizes.map((size) => (
                <li key={size.id} className="flex gap-2">
                  <Check />
                  <span>
                    {size.short} inch: {dollars(size.priceCents)}
                  </span>
                </li>
              ))}
              <li className="flex gap-2">
                <Check />
                <span>
                  Up to {hardcoverTerms.includedPages} pages included, {dollars(hardcoverTerms.extraPageCents)} for each extra page
                </span>
              </li>
              <li className="flex gap-2">
                <Check />
                <span>Free shipping within the United States</span>
              </li>
            </ul>
            <p className="mt-4 flex-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
              {hardcoverOpen
                ? "Design your book in your Chronicle, then order it from the keepsake page."
                : "This is the printed hardbound edition of your keepsake book. Ordering is not open yet. Start a Chronicle and design your book now."}
            </p>
            <Link href={signedIn ? "/dashboard" : "/signup"} className={outline}>
              {signedIn ? "Your Chronicles" : "Start a Chronicle"}
            </Link>
          </article>
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--gc-brown-soft)]">
          The hardbound page count includes the title page. Only square books can be ordered. You can order up to five copies of the same book at once, each at the same price.
        </p>
      </section>

      <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl px-4 pb-6 sm:px-8">
        <h2 id="faq-heading" className="text-3xl sm:text-4xl">
          Questions
        </h2>
        <div className="mt-6 divide-y divide-[var(--gc-line)] rounded-2xl border border-[var(--gc-line)] bg-white/70">
          {faqs.map((faq) => (
            <details key={faq.question} className="group px-5 py-1">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-[var(--gc-brown-deep)]">
                {faq.question}
                <span aria-hidden="true" className="text-xl text-[var(--gc-gold)] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 text-sm leading-7 text-[var(--gc-brown-soft)]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="final-heading" className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
        <div className="rounded-2xl border-2 border-[rgba(217,164,65,0.3)] bg-gradient-to-br from-[rgba(217,164,65,0.14)] to-[rgba(252,247,238,0.6)] px-6 py-10 text-center shadow-[0_4px_20px_rgba(59,42,26,0.08)] sm:px-10">
          <div className="flex justify-center">
            <BrandSeal size="bar" />
          </div>
          <h2 id="final-heading" className="mt-3 text-3xl text-[var(--gc-brown-deep)]">
            Start your Golden’s Chronicle today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-8 text-[var(--gc-brown-soft)]">
            It takes a minute, and every chapter you add is kept. A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.
          </p>
          <p className="mt-6 grid justify-center gap-3 sm:flex">
            <Link href={signedIn ? "/dashboard" : "/signup"} className={cranberryButton}>
              {signedIn ? "Your Chronicles" : "Create your Chronicle"}
            </Link>
            <Link href="/registry" className={quietOnCream}>
              Browse the registry
            </Link>
          </p>
          <p className="mt-4 text-sm text-[var(--gc-brown-soft)]">
            {signedIn ? (
              <Link href="/dashboard" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
                Your Chronicles
              </Link>
            ) : (
              <>
                Already have one?{" "}
                <Link href="/login" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
                  Sign in
                </Link>
              </>
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
