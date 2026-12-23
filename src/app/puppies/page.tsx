import Link from "next/link";
import { HubBreadcrumbJsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/article-parts";
import { AmazonShopBox } from "@/components/amazon-shop";
import { buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import { amazonFootSearches } from "@/content/amazon-searches";
import { chapterPath, chapters, checklist } from "@/content/puppy-guide";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Puppy Guide, Part 1: choosing and the first weeks",
  description:
    "Ten chapters on bringing home a Golden Retriever puppy, from deciding whether a Golden is right for you to Gotcha Day, with a printable checklist.",
  path: "/puppies",
});

export default function PuppiesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 print:max-w-none print:p-0">
      <HubBreadcrumbJsonLd name="Puppies" path="/puppies" />
      <div className="print:hidden">
        <PageIntro kicker="Puppy Guide, Part 1" title="Choosing and the first weeks">
          <p>
            Ten short chapters, in the order most families need them: deciding whether a Golden is right for you, choosing a
            breeder or rescue, reading health clearances, getting your home ready, and the first week, the first vet visits,
            and the first year.
          </p>
          <p>
            Read straight through or start wherever you are. Everything here is general guidance drawn from named public
            sources. Your veterinarian, and your breeder or rescue, know your puppy best.
          </p>
          <p>
            This is Part 1. Day-to-day chapters for the house, feeding, crate training, and the first year are in{" "}
            <Link href="/puppy-guide" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
              Part 2, the first year at home
            </Link>
            . The training chapter, with every other training guide on the site, is listed in the{" "}
            <Link href="/training" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
              Training hub
            </Link>
            .
          </p>
        </PageIntro>
        <p className="mt-8 flex flex-wrap gap-3">
          <Link href={chapterPath(chapters[0].slug)} className={`${buttonClass} no-underline`}>
            Start with chapter 1
          </Link>
          <a href="#checklist" className={`${quietButtonClass} no-underline`}>
            Go to the printable checklist
          </a>
        </p>

        <section aria-labelledby="chapters-heading" className="mt-14">
          <h2 id="chapters-heading" className="text-3xl">
            The chapters
          </h2>
          <ol className="mt-6 grid gap-4">
            {chapters.map((chapter) => (
              <li key={chapter.slug}>
                <Link
                  href={chapterPath(chapter.slug)}
                  className="flex gap-5 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]"
                >
                  <span aria-hidden="true" className="w-8 shrink-0 font-serif text-3xl leading-none text-[var(--gc-gold)]">
                    {chapter.chapter}
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                      Chapter {chapter.chapter} · {chapter.readingMinutes} min read
                    </span>
                    <span className="mt-1 block font-serif text-2xl text-[var(--gc-brown-deep)]">{chapter.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-[var(--gc-brown-soft)]">{chapter.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section
        id="checklist"
        aria-labelledby="checklist-heading"
        className="mt-16 scroll-mt-24 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 sm:p-10 print:mt-0 print:rounded-none print:border-0 print:bg-transparent print:p-0"
      >
        <p className={kickerClass}>Golden Chronicle · The Puppy Guide</p>
        <h2 id="checklist-heading" className="mt-2 text-3xl">
          The printable checklist
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Everything to gather and arrange before your Golden comes home, and the essentials of the first week. Tick items off
          here, or print this page: only the checklist prints.
        </p>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 print:grid-cols-2">
          {checklist.map((group, index) => (
            <section key={group.heading} aria-labelledby={`checklist-group-${index}`} className="break-inside-avoid">
              <h3 id={`checklist-group-${index}`} className="text-xl text-[var(--gc-brown-deep)]">
                {group.heading}
              </h3>
              <ul className="mt-3">
                {group.items.map((item) => (
                  <li key={item}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2 leading-6 text-[var(--gc-brown-deep)] print:min-h-0 print:py-1">
                      <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[var(--gc-accent)]" />
                      <span>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <AmazonShopBox searches={amazonFootSearches("/puppies")} showPicksLink headingLevel={2} />
    </div>
  );
}
