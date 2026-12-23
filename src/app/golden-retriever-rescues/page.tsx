import Link from "next/link";
import { Breadcrumbs, FaqList, PageIntro, SourceList } from "@/components/article-parts";
import { absoluteUrl, faqLd, JsonLd, websiteId } from "@/components/json-ld";
import { RescueStatePicker } from "@/components/rescue-state-picker";
import { DirectoryCardList, StateDirectory } from "@/components/state-directory";
import { UsRescueMap } from "@/components/us-rescue-map";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import { canadianProvinces } from "@/content/canada";
import { isStateCode, regionName } from "@/content/regions";
import { usStates } from "@/content/us-states";
import {
  canadaRescueSections,
  canadianRescueCount,
  grcaCareSource,
  grcaRescueCount,
  grccWantAGoldenSource,
  independentRescueCount,
  neighborFallback,
  parseRescueRegion,
  rescueCardsFor,
  rescueSections,
  rescueUnreachableCount,
  rescueVerifiedCount,
  rescues,
  rescuesChecked,
  rescuesDescription,
  rescuesPath,
  rescuesTitle,
  stateCoverageByCode,
  statesWithoutBasedRescue,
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
      "No. Some groups are on the Golden Retriever Club of America’s CARE list. Others were added after their own websites were opened in December 2026. Golden Chronicle is not affiliated with GRCA or with any rescue, and it does not place dogs.",
  },
  {
    question: "What is the difference between a GRCA CARE listing and an independently verified one?",
    answer:
      "A GRCA CARE listing was on the club’s CARE table labeled revised September 9, 2026, and that group’s site was opened on December 7, 2026. An independently verified listing was not taken from that table. Its own site was opened on December 8, 2026, and the card says so. Both are information, not an endorsement.",
  },
  {
    question: "How does adopting from a Golden rescue usually work?",
    answer:
      "You start on the rescue’s own site, not with a payment app under a sad photo. Expect an application and a real conversation, and often a home visit. Those steps are how a rescue matches a particular dog to a particular house. Ask what veterinary care is already done, what is still needed, and what happens if the match is wrong.",
  },
  {
    question: "What if my state has no rescue based there?",
    answer:
      "The list marks groups that serve your state from somewhere else: “Serves this state, based in” the place they name. If no group is based in the state or says it serves it, the results name that gap and show groups based in neighboring states, or the nearest state when there is no land border.",
  },
  {
    question: "Are Canadian rescues included?",
    answer:
      "Yes, when a group’s own site was opened and it describes Golden Retriever rescue in Canada. The Golden Retriever Club of Canada does not publish a rescue directory. Canadian groups are in the state list under Canada, and again under Canada further down the page.",
  },
];

function rescueCountLine(name: string, cards: { placement: "based-here" | "also-serves" }[]) {
  const based = cards.filter((card) => card.placement === "based-here").length;
  const serves = cards.length - based;
  const rescueWord = cards.length === 1 ? "rescue" : "rescues";
  const parts: string[] = [];
  if (based > 0) parts.push(`${based} based here`);
  if (serves > 0) parts.push(`${serves} ${serves === 1 ? "serves" : "serve"} ${name}`);
  if (parts.length === 0) return `No rescues listed for ${name}.`;
  return `${cards.length} ${rescueWord} for ${name} (${parts.join(", ")})`;
}

const pickerGroups = [
  { label: "United States", options: usStates.map((state) => ({ code: state.code, name: state.name })) },
  { label: "Canada", options: canadianProvinces.map((province) => ({ code: province.code, name: province.name })) },
];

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
      name: "Golden Retriever rescues",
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

export default async function GoldenRetrieverRescuesPage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string }>;
}) {
  const params = await searchParams;
  const raw = params.state?.trim().toLowerCase() ?? "";
  const region = parseRescueRegion(raw);
  const invalid = raw.length > 0 && region === null;
  const cards = region ? rescueCardsFor(region) : [];
  const fallback = region && isStateCode(region) ? neighborFallback(region) : null;
  const uncovered = statesWithoutRescues();
  const servedOnly = statesWithoutBasedRescue().filter((name) => !uncovered.includes(name));
  const usSections = rescueSections().filter((section) => section.id.startsWith("state-"));
  const canadaSections = canadaRescueSections();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={rescueJsonLd()} />
      <JsonLd data={faqLd([...faqs])} />
      <Breadcrumbs
        currentPath={rescuesPath}
        items={[{ label: "Home", href: "/" }, { label: "Golden rescues" }]}
      />
      <div className="mt-6">
        <PageIntro kicker="Adoption" title={rescuesTitle} />
      </div>

      <section aria-labelledby="find-rescue-heading" className="mt-6">
        <h2 id="find-rescue-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          Find a Golden rescue near you
        </h2>
        <p className="mt-2 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          Groups based there come first. A group based somewhere else is labeled with that place.
        </p>
        <RescueStatePicker selected={region ? region.toLowerCase() : ""} groups={pickerGroups} path={rescuesPath} />
        <UsRescueMap coverage={stateCoverageByCode} selected={region && isStateCode(region) ? region : null} />
        <div id="rescue-results" className="scroll-mt-24">
          {invalid ? (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]" role="status">
              That code is not a state, the District of Columbia, or a Canadian province in this directory.
            </p>
          ) : null}
          {!region && !invalid ? (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
              Choose a place to see the groups. The full list is further down the page.
            </p>
          ) : null}
          {region && cards.length > 0 ? (
            <>
              <h2 className="mt-8 text-3xl text-[var(--gc-brown-deep)]">{regionName(region)}</h2>
              <p className="mt-2 text-base text-[var(--gc-brown-soft)]" role="status">
                {rescueCountLine(regionName(region), cards)}
              </p>
              <DirectoryCardList cards={cards} listId={`results-${region.toLowerCase()}`} />
            </>
          ) : null}
          {region && cards.length === 0 && fallback ? (
            <>
              <h2 className="mt-8 text-3xl text-[var(--gc-brown-deep)]">{regionName(region)}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">{fallback.heading}</p>
              {fallback.cards.length > 0 ? (
                <DirectoryCardList cards={fallback.cards} listId={`neighbors-${region.toLowerCase()}`} />
              ) : (
                <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
                  Neighboring states in this directory do not have a group based there either.
                </p>
              )}
            </>
          ) : null}
          {region && cards.length === 0 && !fallback ? (
            <>
              <h2 className="mt-8 text-3xl text-[var(--gc-brown-deep)]">{regionName(region)}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
                No group in this directory is based in {regionName(region)} or says it serves {regionName(region)}.
              </p>
            </>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="list-sources" className="mt-16 max-w-2xl">
        <h2 id="list-sources" className="text-3xl text-[var(--gc-brown-deep)]">
          Where this list comes from
        </h2>
        <div className="mt-4 space-y-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
          <p>
            {rescues.length} groups are listed. {grcaRescueCount} are on the Golden Retriever Club of America’s CARE list.
            CARE is the club’s Committee to Assist Rescue Efforts. The table used here was labeled revised September 9,
            2026, and those sites were opened on <time dateTime="2026-12-07">{formatIsoDate("2026-12-07")}</time>.{" "}
            {independentRescueCount} more were not on that table. Each of those sites was opened on{" "}
            <time dateTime={rescuesChecked}>{formatIsoDate(rescuesChecked)}</time>. {canadianRescueCount} of the added
            groups are in Canada. {rescueVerifiedCount} groups had a live page that identified the organization.{" "}
            {rescueUnreachableCount > 0
              ? `${rescueUnreachableCount} stayed because GRCA still lists them, and the site could not be opened.`
              : "None were left up with a site that could not be opened."}
          </p>
          <p>
            A card tagged “GRCA rescue network” came from that table. A card tagged “Verified Dec 2026” was checked on
            the group’s own site and was not copied from the table. A group is included only when that page was open and
            named the group, the place, and the area it serves. A multi-breed group is included only when its site
            describes a Golden Retriever or retriever program.
          </p>
          <p>
            A listing is information, not an endorsement and not a placement service. Golden Chronicle is not affiliated
            with GRCA or with any group on this page. Phone numbers, personal names, and street addresses are not printed.
            Use the group’s site.
          </p>
          <p>
            {servedOnly.length} places have no group based there, and a group based elsewhere says it serves them:{" "}
            {servedOnly.join(", ")}.{" "}
            {uncovered.length
              ? `No group in this directory is based in, or says it serves: ${uncovered.join(", ")}.`
              : "Every state and the District of Columbia has either a group based there or a group that says it serves there."}
          </p>
        </div>
      </section>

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

      <section aria-labelledby="canada-heading" className="mt-16">
        <h2 id="canada-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          Canada
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          {canadianRescueCount} Canadian groups are listed because their own sites were open on{" "}
          <time dateTime={rescuesChecked}>{formatIsoDate(rescuesChecked)}</time> and described Golden Retriever rescue.
          Choosing a province above also shows a group that is based in another province and says it serves the one you
          picked. The{" "}
          <a href={grccWantAGoldenSource.url} rel="noopener" className={textLinkClass}>
            Golden Retriever Club of Canada’s Want a Golden page
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          points readers toward breeders and breed education. That club’s public site does not publish a rescue directory.
        </p>
        {canadaSections
          .map((section) => ({ ...section, cards: section.cards.filter((card) => card.placement === "based-here") }))
          .filter((section) => section.cards.length > 0)
          .map((section) => (
            <div key={section.id} className="mt-8">
              <h3 className="text-2xl text-[var(--gc-brown-deep)]">{section.label}</h3>
              <DirectoryCardList cards={section.cards} listId={`canada-${section.id}`} heading="h4" />
            </div>
          ))}
      </section>

      <details className="mt-16 rounded-2xl border border-[var(--gc-line)] bg-white/50 p-4 sm:p-6">
        <summary className="cursor-pointer font-serif text-2xl text-[var(--gc-brown-deep)]">Browse all rescues by state</summary>
        <div className="mt-2">
          <StateDirectory
            sections={usSections}
            searchLabel="Search the full list"
            hideJumpNav
            emptyStates={
              uncovered.length
                ? `No group in this directory is based in, or says it serves: ${uncovered.join(", ")}.`
                : ""
            }
          />
        </div>
      </details>

      <FaqList faqs={[...faqs]} />
      <SourceList sources={[grcaCareSource, grccWantAGoldenSource]} />
    </div>
  );
}
