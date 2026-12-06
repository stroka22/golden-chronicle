import { EntryBody, PageIntro, SiteLinks } from "@/components/article-parts";
import type { Section, SiteLink } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Affiliate disclosure",
  description:
    "Golden Chronicle has no active affiliate links. If Golden Gear ever earns commissions, those links will be labelled, and they will never affect which products we choose.",
  path: "/affiliate-disclosure",
});

const updated = "2026-12-06";

const sections: Section[] = [
  {
    heading: "Today: no affiliate links",
    paragraphs: ["At launch, Golden Chronicle has no active affiliate links. Nothing on the site earns us a commission."],
  },
  {
    heading: "In the future: labelled links in Golden Gear",
    paragraphs: [
      "Golden Chronicle may in future earn commissions from some product links in Golden Gear, our planned list of products we actually use. Any such link will be clearly labelled where it appears.",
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
