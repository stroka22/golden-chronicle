import { EntryBody, PageIntro, SiteLinks } from "@/components/article-parts";
import type { Section, SiteLink } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Editorial standards",
  description:
    "How the Golden Knowledge Library and Puppy Guide are written: plain English, named public sources, a review date on every article, no statistic without a source, and never veterinary advice.",
  path: "/editorial-standards",
});

const updated = "2026-12-08";

const sections: Section[] = [
  {
    heading: "Plain English, for owners",
    paragraphs: [
      "The Golden Knowledge Library and the Puppy Guide are written for people who love Golden Retrievers, not for specialists. We write in plain English, keep a calm tone, and explain technical terms when they first appear.",
      "Our articles offer general guidance. They are not a diagnosis, a treatment plan, or a replacement for your veterinarian.",
    ],
  },
  {
    heading: "Sourced from named public organizations",
    paragraphs: [
      "Our information comes from named public organizations, such as the Golden Retriever Club of America (GRCA), the American Kennel Club (AKC), the Orthopedic Foundation for Animals (OFA), the Morris Animal Foundation, the Golden Retriever Foundation, and the American Veterinary Medical Association (AVMA). Where it reads naturally, we name the organization in the text, so you always know who is saying what.",
      "Every Library article lists its sources, linked to the organizations’ own pages, and so does every guide chapter that draws on outside guidance, so you can read the original for yourself.",
    ],
  },
  {
    heading: "No statistic without a source",
    paragraphs: [
      "We do not publish a number, percentage, or prevalence figure unless it comes from a source we cite. When the evidence cannot honestly be reduced to a number, we describe it in words instead: for example, that Goldens are known to be at higher risk of certain cancers.",
    ],
  },
  {
    heading: "Where experts disagree, we say so",
    paragraphs: [
      "Some questions have no single settled answer. The timing of spaying or neutering is one example: experts weigh the evidence differently, and the right choice can depend on the individual dog. In those cases we say that opinions differ, and we defer to your veterinarian.",
    ],
  },
  {
    heading: "Not veterinary advice",
    paragraphs: [
      "Nothing on Golden Chronicle is veterinary advice. We do not give doses, recommend medicines, or explain how to diagnose a condition at home. Our articles close with a reminder to talk to your veterinarian, who knows your dog and their history. If you are worried about your Golden, call your vet.",
    ],
  },
  {
    heading: "Reviewed at least every 12 months",
    paragraphs: [
      "Every article and guide chapter shows the date it was last reviewed. We review each one at least every 12 months, and sooner when a source we rely on changes its guidance.",
    ],
  },
  {
    heading: "No paid placement",
    paragraphs: [
      "No one can pay to appear in our articles, guides, or listings, or to shape what they say. Golden Gear, the history overview, Memory Book Press, and the Library articles on travel and adoption include labelled eBay Partner Network search links, as the affiliate disclosure explains. Amazon links appear on pages that already recommend that kind of item, including Golden Gear, Memory Book Press, parts of the Library, the puppy guide, and training articles. Where Best Amazon Products for Golden Retrievers has a checked product, the link opens that product. Otherwise it opens a search. Those links do not decide what we write. Best Amazon Products for Golden Retrievers does not show a price. We curate it by breed fit, size, safety, and owner demand, not by our own lab testing. A rating there is the figure Amazon showed on the day we checked, with that date next to it. A future list of products we actually use will be labelled the same way, and a commission will never decide what makes that list.",
    ],
  },
  {
    heading: "No comments or reactions",
    paragraphs: [
      "Like the Golden Registry, the Library has no comments, reactions, ratings, or follower counts. It is a reference shelf, not a feed.",
    ],
  },
  {
    heading: "Independence",
    paragraphs: [
      "Golden Chronicle is not affiliated with the GRCA, AKC, OFA, or Morris Animal Foundation. Citing an organization does not mean that it endorses Golden Chronicle.",
    ],
  },
  {
    heading: "Corrections",
    paragraphs: [
      "If you spot an error or guidance that has gone out of date, please contact us. We check every report against the original source, correct what needs correcting, and update the review date.",
    ],
  },
];

const links: SiteLink[] = [
  {
    href: "/library",
    label: "Golden Knowledge Library",
    description: "Topic guides on coat, feeding, health, training, safety, and the senior years.",
  },
  {
    href: "/knowledge",
    label: "Life-stage guides",
    description: "Plain-English guidance for every stage of a Golden’s life.",
  },
  {
    href: "/puppy-guide",
    label: "Puppy Guide: the first year at home",
    description: "Ten chapters from preparing the house through the first year.",
  },
  {
    href: "/puppies",
    label: "Puppy Guide: choosing and the first weeks",
    description: "Ten chapters on bringing a Golden puppy home, with a printable checklist.",
  },
  {
    href: "/affiliate-disclosure",
    label: "Affiliate disclosure",
    description: "How eBay Partner Network search links are labelled, and how a future gear list would be handled.",
  },
];

export default function EditorialStandardsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <PageIntro kicker="About Golden Chronicle" title="Editorial standards">
        <p>How we write, source, and review the Golden Knowledge Library and the Puppy Guide.</p>
        <p className="text-sm">
          Last updated <time dateTime={updated}>{formatIsoDate(updated)}</time>
        </p>
      </PageIntro>
      <EntryBody sections={sections} />
      <SiteLinks links={links} />
    </article>
  );
}
