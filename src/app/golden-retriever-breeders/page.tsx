import Link from "next/link";
import { Breadcrumbs, FaqList, PageIntro, SourceList } from "@/components/article-parts";
import { articleLd, faqLd, JsonLd } from "@/components/json-ld";
import { StateDirectory } from "@/components/state-directory";
import { breederFaqs, breederSections, breederSources, breedersDescription, breedersPath, breedersReviewed, breedersTitle } from "@/content/breeder-guide";
import { clubSections, clubsChecked, memberClubs, statesWithoutClubs } from "@/content/member-clubs";
import { formatIsoDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: breedersTitle,
  description: breedersDescription,
  path: breedersPath,
  modifiedTime: breedersReviewed,
});

const textLinkClass = "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const libraryLinks = [
  { href: "/library/pennhip-and-ofa", label: "PennHIP and OFA" },
  { href: "/library/hip-dysplasia", label: "Hip dysplasia" },
  { href: "/library/elbow-dysplasia", label: "Elbow dysplasia" },
  { href: "/library/subvalvular-aortic-stenosis", label: "Subvalvular aortic stenosis" },
  { href: "/library/ichthyosis", label: "Ichthyosis" },
  { href: "/library/english-cream-golden-retrievers", label: "English cream Goldens" },
  { href: "/library/field-and-show-golden-retrievers", label: "Field and show Goldens" },
  { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
  { href: "/library/cost-of-owning-a-golden-retriever", label: "What it costs to live with a Golden" },
  { href: "/golden-retriever-rescues", label: "Golden Retriever rescues by state" },
];

const missingClubStates = statesWithoutClubs();

function clubListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "GRCA member clubs",
    numberOfItems: memberClubs.length,
    itemListElement: memberClubs.map((club, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: club.name,
      url: club.href,
      description: `${club.city}. ${club.note ?? club.linkLabel}`,
    })),
  };
}

export default function GoldenRetrieverBreedersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd
        data={articleLd({
          title: breedersTitle,
          description: breedersDescription,
          path: breedersPath,
          reviewed: breedersReviewed,
        })}
      />
      <JsonLd data={clubListJsonLd()} />
      <JsonLd data={faqLd([...breederFaqs])} />
      <Breadcrumbs
        currentPath={breedersPath}
        items={[{ label: "Home", href: "/" }, { label: "Finding a breeder" }]}
      />
      <div className="mt-6">
        <PageIntro kicker="Buying a puppy" title={breedersTitle}>
          <p>
            The Golden Retriever Club of America does not hand out a national list of breeders. It tells buyers to learn the
            breed, then contact a local member club. This page summarizes what those GRCA pages ask you to check, and then
            lists the member clubs from GRCA’s public club page, with each club’s own referral or contact link when one could
            be opened.
          </p>
          <p>
            Nothing here is an endorsement of a club, a referral volunteer, or a breeder. No individual breeder is named. No
            personal phone number or personal email is printed. Club sites were checked on{" "}
            <time dateTime={clubsChecked}>{formatIsoDate(clubsChecked)}</time>.
          </p>
        </PageIntro>
      </div>

      <div className="mt-10 max-w-2xl space-y-10">
        {breederSections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`guide-${index}`}>
            <h2 id={`guide-${index}`} className="text-3xl text-[var(--gc-brown-deep)]">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <section aria-labelledby="library-links-heading" className="mt-12">
        <h2 id="library-links-heading" className="text-2xl text-[var(--gc-brown-deep)]">
          Elsewhere on Golden Chronicle
        </h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {libraryLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`inline-flex min-h-11 items-center ${textLinkClass}`}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="club-directory-heading" className="mt-16">
        <h2 id="club-directory-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          GRCA member clubs
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          {memberClubs.length} clubs appear on GRCA’s local-club list and map. The card links to a breeder-referral or puppy
          page when that page was on the club’s site. Otherwise it links to the club’s site or contact page and says what was
          missing. A club whose site did not load stays on the list, with that fact on the card. Cities are the places GRCA
          prints, or the city the club’s own site states. Street addresses are not repeated here.
        </p>
        <StateDirectory
          sections={clubSections()}
          searchLabel="Search clubs"
          emptyStates={
            missingClubStates.length
              ? `GRCA’s club list has no member club in: ${missingClubStates.join(", ")}.`
              : ""
          }
        />
      </section>

      <FaqList faqs={[...breederFaqs]} />
      <SourceList sources={[...breederSources]} />
    </div>
  );
}
