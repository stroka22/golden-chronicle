import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/article-parts";
import { PublicGiftCatalog } from "@/components/gifts/public-gift-catalog";
import { kickerClass } from "@/components/ui";
import { getSession } from "@/lib/data";
import { visibleGiftProducts } from "@/lib/gifts/zazzle";
import { pageMetadata } from "@/lib/metadata";

export const makeGiftsPath = "/make-gifts";

const giftCount = visibleGiftProducts.length;

export const metadata = pageMetadata({
  title: "Make gifts with your Golden's photos",
  description: `Turn photos from your free Chronicle into ${giftCount} custom gifts made by Zazzle: mugs, blankets, canvases, ornaments, calendars, apparel and more.`,
  path: makeGiftsPath,
});

const steps = [
  {
    title: "Add a photo to your free Chronicle",
    text: "A free Chronicle to keep all your Golden's records and memories in one safe place. Upload your favorite photos there.",
  },
  {
    title: `Pick from ${giftCount} custom gifts`,
    text: "Mugs, blankets, canvases, ornaments, calendars, apparel, pet gifts and more, sorted by category.",
  },
  {
    title: "Customize & order on Zazzle",
    text: "Each gift opens on Zazzle with your photo in place. Move, crop or resize it, then order from Zazzle.",
  },
];

const heroIds = ["mug", "blanket", "calendar", "ornament"];

const primaryCta =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#1f3d2e] px-6 text-center text-sm font-semibold text-[#fcf7ee] no-underline shadow-[0_6px_18px_rgba(31,61,46,0.22)] transition-colors hover:bg-[#17301f] sm:w-auto sm:text-base";
const cranberryCta =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#8c1c3a] px-6 text-center text-sm font-semibold text-[#fcf7ee] no-underline shadow-[0_6px_18px_rgba(140,28,58,0.25)] transition-colors hover:bg-[#721530] sm:w-auto sm:text-base";
const quietCta =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#1f3d2e] bg-white/70 px-6 text-center text-sm font-semibold text-[#1f3d2e] no-underline hover:bg-white sm:w-auto sm:text-base";

export default async function MakeGiftsPage() {
  const signedIn = Boolean((await getSession()).userId);
  const hero = heroIds.map((id) => visibleGiftProducts.find((product) => product.id === id)).filter((product) => product !== undefined);

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-4 pt-6 pb-4 sm:px-8 sm:pt-8">
      <Breadcrumbs currentPath={makeGiftsPath} items={[{ label: "Home", href: "/" }, { label: "Make gifts" }]} />

      <section
        aria-labelledby="make-gifts-title"
        className="mt-4 overflow-hidden rounded-3xl border border-[var(--gc-line)] bg-gradient-to-br from-[#fbf3e1] via-[var(--gc-surface)] to-white/70 shadow-[0_6px_28px_rgba(59,42,26,0.08)]"
      >
        <div className="grid items-center gap-6 px-5 py-7 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-10 lg:px-12">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8e2c3f] uppercase">Gifts made with your Golden&apos;s photos</p>
            <h1 id="make-gifts-title" className="mt-3 text-4xl leading-tight text-balance text-[#1f3d2e] sm:text-5xl">
              Make gifts
            </h1>
            <div className="my-5 h-px w-16 bg-[var(--gc-gold)]" />
            <p className="text-lg leading-8 text-[var(--gc-brown-soft)]">
              Turn the photos in your Golden&apos;s Chronicle into {giftCount} custom gifts, from a photo mug or fleece blanket to a
              2027 calendar, an ornament for the tree, or a bandana for your Golden.
            </p>
            <p className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <Link href="/dashboard/gifts" className={primaryCta}>
                Choose your Golden&apos;s photos
              </Link>
              {signedIn ? null : (
                <Link href="/signup?next=/dashboard/gifts" className={cranberryCta}>
                  Create your Chronicle
                </Link>
              )}
            </p>
            {signedIn ? null : (
              <p className="mt-3 text-sm font-semibold text-[var(--gc-brown-deep)]">
                A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.
              </p>
            )}
          </div>
          <ul aria-label="Example gifts" className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:gap-3">
            {hero.map((product, index) => (
              <li key={product.id} className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-[#F8F2E7]">
                <Image
                  src={"/images/make-gifts/" + product.id + ".webp"}
                  alt={product.name + " shown with a sample Golden Retriever photo"}
                  fill
                  priority={index < 2}
                  sizes="(min-width: 1024px) 220px, 45vw"
                  className="object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="make-gifts-steps-heading" className="mt-10">
        <p className={kickerClass}>How it works</p>
        <h2 id="make-gifts-steps-heading" className="mt-3 text-3xl">
          Three simple steps
        </h2>
        <ol className="mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 md:flex-col">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-[var(--gc-gold)] bg-[#fbf3e1] font-serif text-xl text-[#1f3d2e]"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-xl leading-7 text-[#1f3d2e]">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[var(--gc-brown-soft)]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="make-gifts-catalog-heading" className="mt-12">
        <p className={kickerClass}>The gifts</p>
        <h2 id="make-gifts-catalog-heading" className="mt-3 text-3xl">
          {giftCount} custom gifts
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)]">
          Browse by category or see them all. The pictures show each gift with sample photos; your own gifts use your Golden&apos;s
          photos.
        </p>
        <PublicGiftCatalog />
        <p className="mt-5 text-xs leading-5 text-[var(--gc-brown-soft)]">
          Zazzle makes, ships and handles orders and payments for these gifts. Golden Chronicle may earn a commission on purchases.
        </p>
      </section>

      <section
        aria-labelledby="make-gifts-cta-heading"
        className="mt-10 rounded-3xl border-2 border-[rgba(217,164,65,0.35)] bg-[#fbf3e1] px-5 py-8 text-center sm:px-10"
      >
        <h2 id="make-gifts-cta-heading" className="text-3xl text-[#1f3d2e]">
          Ready to make a gift?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[var(--gc-brown-soft)]">
          {signedIn
            ? "Choose a photo from your Golden's Chronicle, then pick a gift."
            : "A free Chronicle to keep all your Golden's records and memories in one safe place."}
        </p>
        <p className="mt-6 grid justify-center gap-3 sm:flex sm:flex-wrap">
          {signedIn ? null : (
            <Link href="/signup?next=/dashboard/gifts" className={cranberryCta}>
              Create your Chronicle
            </Link>
          )}
          <Link href="/dashboard/gifts" className={signedIn ? primaryCta : quietCta}>
            Choose your Golden&apos;s photos
          </Link>
        </p>
      </section>
    </div>
  );
}
