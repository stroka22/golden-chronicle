import { EntryBody, PageIntro, SiteLinks } from "@/components/article-parts";
import type { Section, SiteLink } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Affiliate disclosure",
  description:
    "Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network. As an Amazon Associate I earn from qualifying purchases. Insurance quote buttons are not affiliate links.",
  path: "/affiliate-disclosure",
});

const updated = "2026-12-08";

const sections: Section[] = [
  {
    heading: "The short version",
    paragraphs: [
      "Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network.",
      "As an Amazon Associate I earn from qualifying purchases.",
      "eBay links on this site open a search for a kind of item, such as a used crate, a breed book, or a photo frame. They are not links to one listing. A listing expires, and a search does not. Amazon links carry our Associates tag. Some open a search for a kind of item. Where the checked list has that item, the link opens that product. We may earn a commission if you buy something after using one of those links. The link is labelled where it appears. It does not name a price.",
      "The pet insurance guide links to insurers’ own public quote pages. Those buttons are labeled, and they are not affiliate links. If one is later replaced with an approved affiliate link, the guide will say so beside the button and this page will be updated. A commission will not decide what an article says, and it will not change a sourced figure.",
    ],
  },
  {
    heading: "Where the eBay links are",
    paragraphs: [
      "Golden Gear links to eBay searches for used and hard-to-find gear: brushes, crates, beds, and life jackets. That page is not yet the short list of products we actually use. Those searches are a way to look, not a recommendation of a particular item.",
      "The history overview links to searches for breed books, prints, and collectibles. The six history chapters do not.",
      "Memory Book Press links to searches for frames, albums, and keepsakes. Two Library articles do as well: traveling with a Golden Retriever links to searches for a large crate and a collapsible bowl, and adopting a Golden Retriever links to searches for a large crate and a large bed. The other Library articles, the puppy guide, and Chronicles do not carry eBay links.",
    ],
  },
  {
    heading: "Where the Amazon links are",
    paragraphs: [
      "Amazon links appear only where a page already tells you to get that kind of item. When Best Amazon Products for Golden Retrievers has a checked product for that item, the link opens that product. Otherwise it opens a search. Memory Book Press still searches for a frame, an album, and a memorial stone, because those are not on the checked list. The same is true of a pin brush, nail clippers, a puppy harness, and the other items the list does not name.",
      "Best Amazon Products for Golden Retrievers, at /gear/amazon-picks, is the checked list. We curate it by Golden Retriever breed fit, size, safety, and owner demand, and we did not lab-test the products ourselves. It was checked on Amazon on December 8, 2026. Each card has the size for a Golden, why it suits the breed, and a note when the listing needs one. It does not show a price. A rating on that page is the figure Amazon showed that day, printed with the date. The Training hub index does not add a product of its own. Chronicles do not carry Amazon links. The history chapters do not. The bloat article mentions a slow feeder only to say this site does not sell a bowl, and it has no shopping link.",
    ],
  },
  {
    heading: "In the future: labelled links",
    paragraphs: [
      "Golden Chronicle may later name specific products we actually use at home. That gear list is not written yet, and it is not the same thing as this checked Amazon list. Any product link will be clearly labelled where it appears, and it will not show a price.",
    ],
  },
  {
    heading: "Commissions never choose the products",
    paragraphs: [
      "A commission will never affect which products we choose, or what an article says. The curated gear list will include only things we actually use. An eBay search is not that list, and neither is an Amazon search. We would rather leave a product off the list than recommend something we do not believe in.",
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
    description: "The Golden Retriever buying hub: checked Amazon products, Christmas gifts, and eBay searches for used gear.",
  },
  {
    href: "/gear/amazon-picks",
    label: "Best Amazon Products for Golden Retrievers",
    description: "Products checked on Amazon on December 8, 2026. No prices. Ratings are the figures from that day.",
  },
  {
    href: "/gear/christmas-gifts",
    label: "Best Christmas Gifts for Golden Retrievers",
    description: "Gift ideas drawn from the same checked products. Amazon links are tagged and disclosed. No prices.",
  },
  {
    href: "/history",
    label: "History of the Golden Retriever",
    description: "The sourced history, plus eBay searches for books, prints, and collectibles.",
  },
  {
    href: "/memory-book",
    label: "Memory Book Press",
    description: "Not ready to print a Chronicle. The page links to eBay and Amazon searches for frames, albums, and keepsakes.",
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
