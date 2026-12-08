import { EntryBody, PageIntro, SiteLinks } from "@/components/article-parts";
import type { Section, SiteLink } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Affiliate disclosure",
  description:
    "Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network; as an Amazon Associate we earn from qualifying purchases. Insurance quote buttons are not affiliate links.",
  path: "/affiliate-disclosure",
});

const updated = "2026-12-08";

const sections: Section[] = [
  {
    heading: "The short version",
    paragraphs: [
      "Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network; as an Amazon Associate we earn from qualifying purchases.",
      "eBay links on this site open a search for a kind of item, such as a used crate, a breed book, or a photo frame. They are not links to one listing. A listing expires, and a search does not. We may earn a commission if you buy something after using one of those links. The link is labelled where it appears. It does not name a price, a rating, or a seller we prefer.",
      "The pet insurance guide links to insurers’ own public quote pages. Those buttons are labeled, and they are not affiliate links. If one is later replaced with an approved affiliate link, the guide will say so beside the button and this page will be updated. A commission will not decide what an article says, and it will not change a sourced figure.",
    ],
  },
  {
    heading: "Where the eBay links are",
    paragraphs: [
      "Golden Gear links to eBay searches for used and hard-to-find gear: brushes, crates, beds, and life jackets. That page is not yet the short list of products we actually use. Those searches are a way to look, not a recommendation of a particular item.",
      "The history overview links to searches for breed books, prints, and collectibles. The six history chapters do not.",
      "Memory Book Press links to searches for frames, albums, and keepsakes. Two Library articles do as well: traveling with a Golden Retriever links to searches for a large crate and a collapsible bowl, and adopting a Golden Retriever links to searches for a large crate and a large bed. The other Library articles, the puppy guide, and Chronicles do not carry these links.",
    ],
  },
  {
    heading: "In the future: labelled links",
    paragraphs: [
      "Golden Chronicle may later earn commissions from some product links, including in a planned gear list of products we actually use. No Amazon product links are published today. Any such link will be clearly labelled where it appears.",
    ],
  },
  {
    heading: "Commissions never choose the products",
    paragraphs: [
      "A commission will never affect which products we choose, or what an article says. The curated gear list will include only things we actually use. An eBay search is not that list. We would rather leave a product off the list than recommend something we do not believe in.",
    ],
  },
  {
    heading: "Never on Chronicles",
    paragraphs: [
      "Chronicles are life stories, not advertising space. There are no affiliate links or ads on any Chronicle.",
    ],
  },
  {
    heading: "If anything changes",
    paragraphs: ["If any of this changes, we will update this page first, along with the date at the top."],
  },
];

const links: SiteLink[] = [
  {
    href: "/tools/pet-insurance",
    label: "Golden Retriever pet insurance guide",
    description: "Published research and official plan terms. The quote buttons open insurers’ own pages.",
  },
  {
    href: "/gear",
    label: "Golden Gear",
    description: "eBay searches for used gear. The list of products we use is not published yet.",
  },
  {
    href: "/history",
    label: "History of the Golden Retriever",
    description: "The sourced history, plus eBay searches for books, prints, and collectibles.",
  },
  {
    href: "/memory-book",
    label: "Memory Book Press",
    description: "Not ready to print a Chronicle. The page links to eBay searches for frames, albums, and keepsakes.",
  },
  {
    href: "/editorial-standards",
    label: "Editorial standards",
    description: "How our articles are written, sourced, and reviewed.",
  },
];

export default function AffiliateDisclosurePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <PageIntro kicker="About Golden Chronicle" title="Affiliate disclosure">
        <p>A plain statement of how Golden Chronicle handles product links.</p>
        <p className="text-sm">
          Last updated <time dateTime={updated}>{formatIsoDate(updated)}</time>
        </p>
      </PageIntro>
      <EntryBody sections={sections} />
      <SiteLinks links={links} />
    </article>
  );
}
