import Link from "next/link";
import { ChronicleCta, SourceList } from "@/components/article-parts";
import { EbaySearches } from "@/components/ebay-searches";
import { SectionHub } from "@/components/section-hub";
import { kickerClass } from "@/components/ui";
import { historyEbaySearches } from "@/content/ebay-searches";
import { historyPages, historyPath } from "@/content/history";
import { sectionById } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/metadata";

const section = sectionById("history");

export const metadata = pageMetadata({
  title: "History & Heritage",
  description:
    section?.description ??
    "How the Golden Retriever began at Guisachan, won recognition in Britain, crossed to North America, and became one of the world’s best-loved breeds.",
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

const keptElsewhere = [
  { href: "/library/akc-registration", title: "AKC registration", note: "Part of Get a Golden: limited and full registration, and what a paper does not prove." },
  { href: "/library/grca-code-of-ethics", title: "The GRCA code of ethics", note: "Part of Get a Golden: what breeders should show you." },
  { href: "/library/what-a-parent-club-does", title: "What a parent club does", note: "Part of Get a Golden: what a club roster does, and does not, tell you about a puppy." },
  { href: "/library/grca-care", title: "GRCA CARE", note: "Part of Get a Golden: the rescue network, if you are adopting." },
  { href: "/library/finding-a-golden-in-the-uk", title: "Finding a Golden in the United Kingdom", note: "Part of Get a Golden: where to look for a puppy in the United Kingdom." },
  { href: "/library/finding-a-golden-in-canada", title: "Finding a Golden in Canada", note: "Part of Get a Golden: where to look for a puppy in Canada." },
  { href: "/library/golden-vs-flat-coated", title: "Golden vs Flat-Coated Retriever", note: "Part of Get a Golden: how the two retrievers compare when you are choosing." },
];

export default function HistoryPage() {
  return (
    <SectionHub sectionId="history">
      <section aria-labelledby="kept-elsewhere-heading" className="mt-14">
        <h2 id="kept-elsewhere-heading" className="text-3xl">
          Connected from other sections
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Choosing, breeding, and rescue live in Get a Golden. These guides point back to the breed’s history.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {keptElsewhere.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
              >
                <span className="block font-serif text-xl text-[var(--gc-accent)]">{item.title}</span>
                <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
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

      <p className="mt-10 text-sm leading-7 text-[var(--gc-brown-soft)]">
        Every claim on the six chapters is checked against a named source. Where sources disagree on a date, the chapter says
        so. Read them in order, starting with{" "}
        <Link href={historyPath(historyPages[0].slug)} className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          Origins in the Scottish Highlands
        </Link>
        .
      </p>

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
    </SectionHub>
  );
}
