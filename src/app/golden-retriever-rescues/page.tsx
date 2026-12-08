import Link from "next/link";
import { Breadcrumbs, FaqList, PageIntro, SourceList } from "@/components/article-parts";
import { absoluteUrl, faqLd, JsonLd, websiteId } from "@/components/json-ld";
import { OrgDirectory, type DirectoryCard } from "@/components/org-directory";
import { breedersPath } from "@/content/grca-clubs";
import {
  canadaRescues,
  grcaCareList,
  rescueCounts,
  rescueFaqs,
  rescueVerificationLabel,
  rescues,
  rescuesChecked,
  rescuesDescription,
  rescuesPath,
  rescuesTitle,
  type RescueListing,
} from "@/content/rescues";
import type { Source } from "@/content/types";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: rescuesTitle,
  description: rescuesDescription,
  path: rescuesPath,
  modifiedTime: rescuesChecked,
});

const textLinkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const checkedLabel = formatIsoDate(rescuesChecked);

const canadaSource: Source = {
  title: "Golden Rescue",
  publisher: "The Canadian Golden Retriever Adoption Service Inc.",
  url: "https://goldenrescue.ca/",
};

const sources: Source[] = [grcaCareList, canadaSource];

function rescueCard(rescue: RescueListing): DirectoryCard {
  return {
    id: rescue.id,
    name: rescue.name,
    homeState: rescue.homeState,
    states: rescue.states,
    area: rescue.area,
    place: rescue.base,
    website: rescue.website,
    referralUrl: null,
    referralLabel: null,
    statusLabel: rescueVerificationLabel(rescue),
    note: rescue.note,
  };
}

const cards: DirectoryCard[] = [
  ...rescues.map(rescueCard),
  ...canadaRescues.map((rescue) => ({
    id: rescue.id,
    name: rescue.name,
    homeState: "CAN",
    states: ["CAN"],
    area: rescue.area,
    place: rescue.base,
    website: rescue.website,
    referralUrl: null,
    referralLabel: null,
    statusLabel: "Verified on own site",
    note: rescue.note,
  })),
];

function rescueJsonLd() {
  const counts = rescueCounts();
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: rescuesTitle,
    description: rescuesDescription,
    url: absoluteUrl(rescuesPath),
    dateModified: rescuesChecked,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      name: "Golden Retriever rescue groups",
      numberOfItems: counts.total + counts.canada,
      itemListElement: cards.map((card, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: card.name,
        url: card.website,
        description: [card.area, card.place ? `Based in ${card.place}` : null, card.statusLabel, card.note]
          .filter(Boolean)
          .join(". "),
      })),
    },
  };
}

export default function GoldenRetrieverRescuesPage() {
  const counts = rescueCounts();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={rescueJsonLd()} />
      <JsonLd data={faqLd([...rescueFaqs])} />
      <Breadcrumbs
        currentPath={rescuesPath}
        items={[{ label: "Home", href: "/" }, { label: "Golden Retriever rescues" }]}
      />
      <div className="mt-6">
        <PageIntro kicker="Rescue directory" title={rescuesTitle}>
          <p>
            These are the Golden Retriever rescue groups on the Golden Retriever Club of America’s CARE list, revised{" "}
            <time dateTime={grcaCareList.revised}>{formatIsoDate(grcaCareList.revised)}</time>. Each group’s website was
            opened on <time dateTime={rescuesChecked}>{checkedLabel}</time>. {counts.verified} of the {counts.total} United
            States groups were verified on their own site. One group is still on the GRCA list and is marked “Listed by
            GRCA, site unreachable.”
          </p>
          <p>
            A listing is information, not an endorsement. GRCA CARE says these groups meet its published criteria for
            affiliation. Golden Chronicle has not visited them, does not place dogs, and does not take a fee. Phone numbers
            and personal emails from the sites are not printed here. Use the group’s own site to apply or ask a question.
          </p>
        </PageIntro>
      </div>

      <section aria-labelledby="how-adopting-works" className="mt-12 max-w-2xl">
        <h2 id="how-adopting-works" className="text-3xl text-[var(--gc-brown-deep)]">
          How adopting from a Golden rescue works
        </h2>
        <div className="mt-4 space-y-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
          <p>
            A breed rescue is not a pet-store window. The groups on this list describe dogs who need a next home because a
            person died, a household changed, or a shelter called. Many of the sites say the dog lives with a foster family
            first, so someone has watched the dog with children, cats, stairs, and a crate.
          </p>
          <p>
            The path those sites describe is similar, and it is not identical. You read their process. You apply. They ask
            about your house, your schedule, and your other animals. You may visit, or they may visit you. You sign their
            agreement. Ask what veterinary work is already done, what is still ahead, and what happens if the match is wrong.
            A rescue that wants the dog back is protecting the dog.
          </p>
          <p>
            Adoption fees are not printed here. They change, and a fee is not proof of care. The{" "}
            <Link href="/library/adopting-a-golden-retriever" className={textLinkClass}>
              adopting a Golden Retriever
            </Link>{" "}
            article is the longer explanation, including what to ask before you say yes. If you are deciding between a puppy
            and a rescue dog, the{" "}
            <Link href={breedersPath} className={textLinkClass}>
              breeder guide
            </Link>{" "}
            is the other path, through GRCA member clubs rather than a list of kennels.
          </p>
        </div>
      </section>

      <OrgDirectory
        cards={cards}
        checked={rescuesChecked}
        checkedLabel={checkedLabel}
        visitLabel="Visit site"
        emptyLabel="No GRCA CARE rescue on this list names this state as a home base or an area served. That is not a claim that no Golden needs a home there. Start with a neighboring state, or read the CARE page linked in the sources."
      />

      <FaqList faqs={[...rescueFaqs]} />
      <SourceList sources={sources} />
    </div>
  );
}
