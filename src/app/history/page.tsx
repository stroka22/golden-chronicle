import Link from "next/link";
import { Breadcrumbs, ChronicleCta, EntryCards, PageIntro, ReviewedLine, SourceList } from "@/components/article-parts";
import { EbaySearches } from "@/components/ebay-searches";
import { kickerClass } from "@/components/ui";
import { historyEbaySearches } from "@/content/ebay-searches";
import { historyCard, historyPages, historyPath } from "@/content/history";
import { guidesIn } from "@/content/guides";
import { guideCard } from "@/components/section-hub";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "The History of the Golden Retriever",
  description:
    "How the Golden Retriever began at Guisachan in the Scottish Highlands, won recognition in Britain, crossed to North America, and became one of the world’s best-loved breeds. Every page names its sources and shows when it was last reviewed.",
  path: "/history",
});

const overviewSources = [
  {
    title: "Breed History",
    publisher: "Golden Retriever Club of America",
    url: "https://grca.org/about-the-breed/breed-history/",
  },
  {
    title: "Golden Retriever Dog Breed Information (history and “Did You Know”)",
    publisher: "American Kennel Club",
    url: "https://www.akc.org/dog-breeds/golden-retriever/",
  },
  {
    title: "Pets — Liberty",
    publisher: "Gerald R. Ford Presidential Library and Museum (NARA)",
    url: "https://www.fordlibrarymuseum.gov/the-fords/pets",
  },
  {
    title: "The Early Days of the Golden Retriever in Canada",
    publisher: "Golden Retriever Club of Canada (a Canadian Kennel Club national breed club)",
    url: "https://grcc.net/the-early-days-of-the-golden-retriever-in-canada/",
  },
  {
    title: "2013 Guisachan Gathering",
    publisher: "Friends of Guisachan (Golden Retriever Club of Scotland)",
    url: "https://friendsofguisachan.org/main/events-2/",
  },
  {
    title: "Golden Retriever (secondary reference)",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Golden_Retriever",
  },
];

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <Breadcrumbs currentPath="/history" items={[{ label: "History" }]} />
      <div className="mt-6">
        <PageIntro kicker="The History" title="The history of the Golden Retriever">
          <p>
            The Golden Retriever is a Scottish breed, fewer than two hundred years old, with an unusually well-documented
            beginning. From a single kennel at Guisachan in the Scottish Highlands, the breed reached the show benches of
            Britain, the farms and ranches of North America, and, eventually, the White House. This is the story, told in six
            parts, each with its own sources.
          </p>
          <p>
            Every claim here is checked against a real source — the AKC, the GRCA, the Golden Retriever Club of Canada, the
            Friends of Guisachan, the Gerald R. Ford Presidential Library, and (clearly labelled where used) Wikipedia. Where
            sources disagree on a date, we say so.
          </p>
        </PageIntro>
        <ReviewedLine reviewed="2026-12-06" minutes={18} />
      </div>

      <section aria-labelledby="chapters-heading" className="mt-12">
        <h2 id="chapters-heading" className="text-3xl">
          The story in six parts
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Read in order, or start wherever the story takes you. Each part stands on its own.
        </p>
        <EntryCards items={historyPages.map(historyCard)} />
      </section>

      <section aria-labelledby="history-library-heading" className="mt-14">
        <h2 id="history-library-heading" className="text-3xl">
          More on the breed
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Library guides on the people and the clubs behind the breed, and the most-followed accounts. This page is part of{" "}
          <Link href="/explore" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Golden World
          </Link>
          .
        </p>
        <EntryCards
          items={guidesIn("golden-world", "history")
            .filter((guide) => guide.href.startsWith("/library/") || guide.href === "/most-followed-golden-retrievers")
            .map(guideCard)}
        />
      </section>

      <section aria-labelledby="timeline-heading" className="mt-14">
        <p className={kickerClass}>A short timeline</p>
        <h2 id="timeline-heading" className="mt-2 text-3xl">
          Key dates
        </h2>
        <ol className="mt-6 grid gap-3">
          {[
            { year: "1835", text: "Lord Tweedmouth begins the kennel stud book that would later prove the breed’s ancestry." },
            { year: "1868", text: "Nous and Belle produce the first litter of four yellow puppies at Guisachan." },
            { year: "1908", text: "Goldens first shown in England, at the Crystal Palace show, listed as “Flat Coats (Golden).”" },
            { year: "1911", text: "The Golden Retriever Club (of England) is formed; the Kennel Club classes the breed as “Yellow or Golden.”" },
            { year: "1920", text: "The name is settled as “Golden Retriever” (per Wikipedia)." },
            { year: "1925", text: "The AKC recognises the Golden Retriever; the first Golden is registered in November 1925." },
            { year: "1927", text: "The Canadian Kennel Club recognises the breed." },
            { year: "1938", text: "The Golden Retriever Club of America is founded." },
            { year: "1977", text: "The first three AKC Obedience Champions of any breed are all Goldens." },
            { year: "2006", text: "188 Golden Retrievers gather at Guisachan; 222 gather there in 2013." },
          ].map((item) => (
            <li
              key={item.year}
              className="flex gap-4 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-4 text-sm leading-6 text-[var(--gc-brown-deep)] sm:text-base"
            >
              <span aria-hidden="true" className="w-16 shrink-0 font-serif text-xl text-[var(--gc-gold)]">
                {item.year}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="continue-heading" className="mt-14">
        <h2 id="continue-heading" className="text-2xl">
          Keep reading
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          <li>
            <Link
              href="/knowledge"
              className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
            >
              <span className={`block ${kickerClass}`}>For today</span>
              <span className="mt-1 block font-serif text-xl text-[var(--gc-accent)]">The Knowledge Library</span>
              <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">
                Plain-English guidance for every stage of a Golden’s life.
              </span>
            </Link>
          </li>
          <li>
            <Link
              href={historyPath(historyPages[0].slug)}
              className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
            >
              <span className={`block ${kickerClass}`}>Start at the beginning</span>
              <span className="mt-1 block font-serif text-xl text-[var(--gc-accent)]">Origins in the Scottish Highlands</span>
              <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">
                Nous, Belle, and the litter of 1868.
              </span>
            </Link>
          </li>
        </ul>
      </section>

      <SourceList sources={overviewSources} />

      <EbaySearches
        headingId="memorabilia-heading"
        heading="Books, prints, and collectibles"
        intro="Out-of-print breed books, older prints, and small Golden Retriever collectibles are easier to find used than new. These open eBay searches. They are not part of the sourced history above, and we do not vouch for a seller or for what a listing claims about age."
        searches={historyEbaySearches}
      />

      <ChronicleCta title="Start a Chronicle" action="Start a Chronicle">
        The Golden’s story began at Guisachan, and it is still being written — add your Golden to the story. A Chronicle keeps
        their life record, from Gotcha Day onward, with the warmth and dignity a long history deserves.
      </ChronicleCta>
    </div>
  );
}
