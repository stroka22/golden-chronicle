import Link from "next/link";
import { AmazonShopBox } from "@/components/amazon-shop";
import { KeepsakeCompare } from "@/components/keepsake-compare";
import { EbaySearches } from "@/components/ebay-searches";
import { buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import { amazonFootSearches } from "@/content/amazon-searches";
import { memoryEbaySearches } from "@/content/ebay-searches";
import { getSession, loadDashboard } from "@/lib/data";
import { digitalEdition, formatPrice } from "@/lib/digital/products";
import { hardcoverStatus } from "@/lib/hardcover/checkout";
import { dollars, hardcoverQuantity, hardcoverSizes, hardcoverTerms } from "@/lib/hardcover/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Memory Book Press: keepsake books from a Chronicle",
  description:
    "Turn your Golden's Chronicle into a keepsake book: a free PDF, the $4.97 Digital Edition, or a printed hardbound book (8 × 8 $49, 10.75 × 10.75 $69).",
  path: "/memory-book",
});

const cranberryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[#8c1c3a] px-6 text-center text-base font-semibold text-[#fcf7ee] no-underline shadow-[0_6px_18px_rgba(140,28,58,0.25)] transition-colors hover:bg-[#721530]";

function Point({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-2 size-2 shrink-0 rotate-45 bg-[#E3BD6B]" />
      <span>{children}</span>
    </li>
  );
}

export default async function MemoryBookPage() {
  const session = await getSession();
  const signedIn = Boolean(session.userId);
  // Signed in with exactly one Chronicle: go straight to its Digital Edition page.
  let digitalHref = "/signup?next=%2Fdashboard";
  if (signedIn && session.supabase && session.userId) {
    const desk = await loadDashboard(session.supabase, session.userId);
    digitalHref = desk.chronicles.length === 1 ? "/dashboard/chronicles/" + desk.chronicles[0]!.id + "/digital" : "/dashboard";
  }
  const hardcoverOpen = hardcoverStatus().open;
  const start = signedIn
    ? { href: "/dashboard", label: "Open your Chronicles" }
    : { href: "/signup", label: "Create your Chronicle" };

  return (
    <article className="mx-auto w-full min-w-0 max-w-4xl px-4 py-10 sm:px-8 sm:py-14">
      <p className={kickerClass}>Keepsakes from a Chronicle</p>
      <h1 className="mt-3 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">Memory Book Press</h1>
      <div className="my-5 h-[3px] w-16 bg-gradient-to-r from-[var(--gc-gold)] to-transparent" />
      <p className="max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
        Your Golden&apos;s Chronicle holds the photographs and dated milestones. Memory Book Press turns them into a book you can keep: a free PDF, a
        finished Digital Edition, or a printed hardbound copy.
      </p>
      <p className="mt-4 text-base font-semibold text-[var(--gc-brown-deep)]">A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.</p>
      <p className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
        <Link href={start.href} className={cranberryButton}>
          {start.label}
        </Link>
        <Link href="/chronicles" className={quietButtonClass + " bg-white/60 px-6 no-underline"}>
          What is a Chronicle?
        </Link>
      </p>

      <section aria-labelledby="editions-heading" className="mt-12">
        <h2 id="editions-heading" className="text-3xl sm:text-4xl">
          Three ways to keep the book
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <article className="flex flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">Free</p>
            <h3 className="mt-2 text-2xl text-[var(--gc-brown-deep)]">Keepsake PDF</h3>
            <p className="mt-1 font-serif text-3xl text-[var(--gc-brown-deep)]">$0</p>
            <ul className="mt-4 grid flex-1 list-none gap-2 p-0 text-[15px] leading-6">
              <Point>Compose the pages yourself from your Chronicle&apos;s photographs</Point>
              <Point>A title page with a dedication</Point>
              <Point>Download and print at home as often as you like</Point>
            </ul>
          </article>

          <article className="flex flex-col rounded-2xl border-2 border-[#1F3D2E] bg-white p-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">Digital Edition</p>
            <h3 className="mt-2 text-2xl text-[var(--gc-brown-deep)]">{digitalEdition.name}</h3>
            <p className="mt-1 font-serif text-3xl text-[var(--gc-brown-deep)]">{formatPrice(digitalEdition.priceCents)}</p>
            <ul className="mt-4 grid flex-1 list-none gap-2 p-0 text-[15px] leading-6">
              {digitalEdition.includes.map((item) => (
                <Point key={item}>{item}</Point>
              ))}
            </ul>
            <Link href={digitalHref} className={cranberryButton + " mt-5 w-full"}>
              Get the Digital Edition · {formatPrice(digitalEdition.priceCents)}
            </Link>
            <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">
              One payment per Chronicle.{" "}
              <Link href="/gift" className="font-semibold text-[var(--gc-accent)]">
                Give it as a gift
              </Link>
              .
            </p>
          </article>

          <article className="flex flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">
              {hardcoverOpen ? "Hardbound · ordering open" : "Hardbound · not open yet"}
            </p>
            <h3 className="mt-2 text-2xl text-[var(--gc-brown-deep)]">Printed hardcover</h3>
            <p className="mt-1 font-serif text-3xl text-[var(--gc-brown-deep)]">
              {hardcoverSizes.map((size) => dollars(size.priceCents)).join(" / ")}
            </p>
            <ul className="mt-4 grid flex-1 list-none gap-2 p-0 text-[15px] leading-6">
              {hardcoverSizes.map((size) => (
                <Point key={size.id}>
                  {size.label} square, {dollars(size.priceCents)}
                </Point>
              ))}
              <Point>
                Up to {hardcoverTerms.includedPages} pages included, {dollars(hardcoverTerms.extraPageCents)} for each extra page
              </Point>
              <Point>{hardcoverTerms.shipping}</Point>
              <Point>Up to {hardcoverQuantity.max} copies of the same book in one order</Point>
            </ul>
            <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">
              {hardcoverOpen
                ? "Design your book in your Chronicle, then order it from the keepsake book page. Stripe collects your US shipping address."
                : "Printed books are not open for orders yet. You can design your book in your Chronicle now."}
            </p>
          </article>
        </div>
      </section>

      <KeepsakeCompare
        links={{ free: start.href, digital: digitalHref, hardcover: start.href }}
        hardcoverOpen={hardcoverOpen}
        id="memory-book-compare"
      />

      <section aria-labelledby="how-book-heading" className="mt-12 rounded-3xl bg-[#fcf7ee] p-5 sm:p-8">
        <h2 id="how-book-heading" className="text-3xl">
          How it works
        </h2>
        <ol className="mt-5 grid list-decimal gap-3 pl-5 text-[15px] leading-7 text-[var(--gc-brown-deep)]">
          <li>Create your Chronicle: create an account and begin. A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.</li>
          <li>Add photographs, captions, and dated milestones.</li>
          <li>Open the keepsake book in your Chronicle, choose and arrange the pages, and save.</li>
          <li>Download the free PDF, get the Digital Edition, or order the hardbound book.</li>
        </ol>
        <p className="mt-5 text-sm leading-6 text-[var(--gc-brown-soft)]">
          For printing, upload the original photographs from your phone or camera rather than screenshots or copies from social media. The keepsake
          page tells you if a photograph looks too small to print sharply.
        </p>
        <p className="mt-6">
          <Link href={start.href} className={buttonClass + " no-underline"}>
            {signedIn ? "Open your Chronicles" : "Create your Chronicle"}
          </Link>
        </p>
      </section>

      <EbaySearches
        headingId="keepsakes-heading"
        heading="Frames, albums, and keepsakes"
        intro="If you also want a frame, an album, or a small keepsake, these open eBay searches. Take your time. A purchase is not part of saying goodbye."
        searches={memoryEbaySearches}
      />
      <AmazonShopBox searches={amazonFootSearches("/memory-book")} showPicksLink headingLevel={2} />
    </article>
  );
}
