import { EntryBody, PageIntro, SiteLinks } from "@/components/article-parts";
import type { Section, SiteLink } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Affiliate disclosure",
  description:
    "Golden Chronicle may earn a commission from links on this site; as an Amazon Associate we earn from qualifying purchases. The pet insurance guide links to insurers’ own quote pages, which are not affiliate tracking links today.",
  path: "/affiliate-disclosure",
});

const updated = "2026-12-07";

const sections: Section[] = [
  {
    heading: "The short version",
    paragraphs: [
      "Golden Chronicle may earn a commission from links on this site; as an Amazon Associate we earn from qualifying purchases.",
      "No affiliate tracking links are published on the site today. The pet insurance guide links to insurers’ own public quote pages. Those buttons are labeled, and they are not affiliate links yet. If one is later replaced with an approved affiliate link, the guide will say so beside the button and this page will be updated. A commission will not decide what an article says, and it will not change a sourced figure.",
    ],
  },
  {
    heading: "In the future: labelled links",
    paragraphs: [
      "Golden Chronicle may later earn commissions from some product links, including in a planned gear list of products we actually use. Any such link will be clearly labelled where it appears.",
    ],
  },
  {
    heading: "Commissions never choose the products",
    paragraphs: [
      "A commission will never affect which products we choose. We list only things we actually use, and we would rather leave a product off the list than recommend something we do not believe in.",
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
    label: "Golden Gear (coming soon)",
    description: "A short, honest list of products we actually use.",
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
