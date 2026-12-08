import Link from "next/link";
import { Breadcrumbs, FaqList, PageIntro, SourceList } from "@/components/article-parts";
import { absoluteUrl, faqLd, JsonLd, websiteId } from "@/components/json-ld";
import { StateDirectory } from "@/components/state-directory";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import {
  grcaCareSource,
  grccWantAGoldenSource,
  rescueSections,
  rescueUnreachableCount,
  rescueVerifiedCount,
  rescues,
  rescuesChecked,
  rescuesDescription,
  rescuesPath,
  rescuesTitle,
  statesWithoutRescues,
} from "@/content/rescues";

export const metadata = pageMetadata({
  title: rescuesTitle,
  description: rescuesDescription,
  path: rescuesPath,
  modifiedTime: rescuesChecked,
});

const textLinkClass = "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const faqs = [
  {
    question: "Is a listing on this page an endorsement?",
    answer:
      "No. The page repeats the Golden Retriever Club of America’s CARE list and links to each group’s own site after that site was opened. Golden Chronicle is not affiliated with GRCA or with any rescue, and it does not place dogs.",
  },
  {
    question: "How does adopting from a Golden rescue usually work?",
    answer:
      "You start on the rescue’s own site, not with a payment app under a sad photo. Expect an application and a real conversation, and often a home visit. Those steps are how a rescue matches a particular dog to a particular house. Ask what veterinary care is already done, what is still needed, and what happens if the match is wrong.",
  },
  {
    question: "What if my state has no rescue based there?",
    answer:
      "Look at neighboring states. Many groups list other areas they serve, and those groups appear again under each of those states, marked “Also serves this state.” If a state is missing entirely, GRCA’s CARE page is still the list to recheck, because this directory does not add groups that were not on it.",
  },
  {
    question: "Are Canadian rescues included?",
    answer:
      "No. GRCA CARE’s public table is a United States list. The Golden Retriever Club of Canada’s Want a Golden page points readers toward breeders and breed education, and that club’s public site does not publish a rescue directory. This page does not add Canadian groups from memory.",
  },
];

const missingStates = statesWithoutRescues();

function rescueJsonLd() {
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
      name: "GRCA CARE Golden Retriever rescues",
      numberOfItems: rescues.length,
      itemListElement: rescues.map((rescue, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: rescue.name,
        url: rescue.websiteUrl,
        description: rescue.areaServed,
      })),
    },
  };
}

export default function GoldenRetrieverRescuesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={rescueJsonLd()} />
      <JsonLd data={faqLd([...faqs])} />
      <Breadcrumbs
        currentPath={rescuesPath}
        items={[{ label: "Home", href: "/" }, { label: "Golden rescues" }]}
      />
      <div className="mt-6">
        <PageIntro kicker="Adoption" title={rescuesTitle}>
          <p>
            These are the Golden Retriever rescues on the Golden Retriever Club of America’s CARE list. CARE is the club’s
            Committee to Assist Rescue Efforts. The table used here was labeled revised September 9, 2026. Each group’s site
            was opened on <time dateTime={rescuesChecked}>{formatIsoDate(rescuesChecked)}</time>. {rescues.length} groups are
            listed. {rescueVerifiedCount} had a live site that identified the group as a Golden Retriever rescue.
            {rescueUnreachableCount > 0
              ? ` ${rescueUnreachableCount} remained listed because GRCA still lists them, and the site could not be opened.`
              : " None were dropped, and none are marked site-unreachable."}
          </p>
          <p>
            A listing is information, not an endorsement and not a placement service. Golden Chronicle is not affiliated with
            GRCA or with any group below. Phone numbers and personal email addresses are not printed. Use the group’s site.
          </p>
        </PageIntro>
      </div>

      <section aria-labelledby="how-adoption-works" className="mt-12 max-w-2xl">
        <h2 id="how-adoption-works" className="text-3xl text-[var(--gc-brown-deep)]">
          How adopting from a Golden rescue works
        </h2>
        <div className="mt-4 space-y-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
          <p>
            You apply to one group, through the site linked on its card. A careful rescue asks about your home, your other
            pets, and your schedule, and it often visits or talks long enough to learn whether a particular dog fits. That
            is slower than buying a puppy the day you decide. It is the rescue protecting a dog who has already lost a home.
          </p>
          <p>
            Ask why the dog is there, what veterinary care is finished, what is still needed, and whether the group wants the
            dog back if the match fails. An adult or a senior may come with a known limp, a thyroid diagnosis, or a clear
            dislike of cats. Those facts are useful. A mystery sold as a bargain is not. The library article{" "}
            <Link href="/library/adopting-a-golden-retriever" className={textLinkClass}>
              Adopting a Golden Retriever
            </Link>{" "}
            goes further on applications, home visits, and records.
          </p>
          <p>
            People who want a puppy from a breeder, rather than a dog from rescue, should read{" "}
            <Link href="/golden-retriever-breeders" className={textLinkClass}>
              Finding a responsible breeder
            </Link>
            . That page links to GRCA member clubs. It does not list individual breeders.
          </p>
        </div>
      </section>

      <StateDirectory
        sections={rescueSections()}
        searchLabel="Search rescues"
        emptyStates={
          missingStates.length
            ? `No group in this directory is based in, or listed by GRCA as serving: ${missingStates.join(", ")}.`
            : ""
        }
      />

      <section aria-labelledby="canada-heading" className="mt-16 max-w-2xl">
        <h2 id="canada-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          Canada
        </h2>
        <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
          GRCA CARE’s public table is a United States list. It does not name Canadian rescues. The{" "}
          <a href={grccWantAGoldenSource.url} rel="noopener" className={textLinkClass}>
            Golden Retriever Club of Canada’s Want a Golden page
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          points readers toward breeders and breed education. That club’s public site does not publish a rescue directory.
          This page does not invent one.
        </p>
      </section>

      <FaqList faqs={[...faqs]} />
      <SourceList sources={[grcaCareSource, grccWantAGoldenSource]} />
    </div>
  );
}
