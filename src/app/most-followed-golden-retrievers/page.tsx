import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/article-parts";
import { absoluteUrl, JsonLd, websiteId } from "@/components/json-ld";
import { SocialRankings } from "@/components/social-rankings";
import {
  creatorPlatforms,
  dogLabel,
  feedspotGoldenList,
  formatCountDate,
  listingHeading,
  organizationSection,
  rankedAccounts,
  rankedOrganizations,
  socialAccounts,
  socialAccountsCheckedLabel,
  socialAccountsDescription,
  socialAccountsLastChecked,
  socialAccountsPath,
  socialAccountsTitle,
  tuckerMemorial,
  verificationLabel,
  withRanks,
  type SocialAccount,
} from "@/content/social-accounts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: socialAccountsTitle,
  description: socialAccountsDescription,
  path: socialAccountsPath,
});

const textLinkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const instagramTrackerCount = socialAccounts.filter(
  (account) => account.platform === "instagram" && account.verification === "verified_via_tracker",
).length;

function itemDescription(account: SocialAccount) {
  const dogs = dogLabel(account);
  const parts = [
    dogs ? `Dogs: ${dogs}` : null,
    account.owner ? `Creator: ${account.owner}` : null,
    `${account.countDisplay} ${account.countType}`,
    verificationLabel(account),
    account.description,
    account.caveat,
    account.memorial === "tucker"
      ? `${tuckerMemorial.before} ${tuckerMemorial.sourceLabel}. ${tuckerMemorial.after}`
      : null,
  ];
  return parts.filter((part): part is string => Boolean(part)).join(". ");
}

function itemList(name: string, accounts: readonly SocialAccount[]) {
  const rows = withRanks(accounts);
  return {
    "@type": "ItemList",
    name,
    numberOfItems: rows.length,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: rows.map(({ account, rank }) => ({
      "@type": "ListItem",
      position: rank,
      name: listingHeading(account),
      url: account.profileUrl,
      ...(account.avatarUrl ? { image: account.avatarUrl } : {}),
      description: itemDescription(account),
    })),
  };
}

function socialJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: socialAccountsTitle,
    description: socialAccountsDescription,
    url: absoluteUrl(socialAccountsPath),
    dateModified: socialAccountsLastChecked,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: [
      ...creatorPlatforms.map((platform) => itemList(platform.title, rankedAccounts(platform.id))),
      itemList(organizationSection.title, rankedOrganizations()),
    ],
  };
}

export default function MostFollowedGoldenRetrieversPage() {
  return (
    <div data-page="social-rankings" className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={socialJsonLd()} />
      <Breadcrumbs
        currentPath={socialAccountsPath}
        items={[{ label: "Home", href: "/" }, { label: "Most-followed Goldens" }]}
      />
      <div className="mt-6">
        <PageIntro kicker="Social accounts" title={socialAccountsTitle}>
          <p>
            Some Golden Retrievers have large public followings. This page ranks accounts that are mainly about the breed,
            on YouTube, TikTok, Instagram, Facebook, and X. Breed clubs and rescues are listed on their own.
          </p>
          <p>
            Each count is the figure the source showed on {socialAccountsCheckedLabel}, including numbers a platform had
            already rounded. A row marked “reported” keeps the older date on that row. Counts change daily. The same dog is
            not given a combined total, because audiences overlap and the platforms do not round in the same way.
          </p>
        </PageIntro>
      </div>

      <SocialRankings />

      <section id="how-counts-were-gathered" aria-labelledby="method-heading" className="mt-16 scroll-mt-6 max-w-2xl">
        <h2 id="method-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          How these counts were gathered
        </h2>
        <div className="mt-4 space-y-4 text-base leading-7 text-[var(--gc-brown-soft)]">
          <p>
            Every figure comes from a page or an API response loaded on {socialAccountsCheckedLabel}. Nothing on this page
            is an estimate. Accounts without a current count are not listed.
          </p>
          <p>
            YouTube subscriber counts were read on the channel page. TikTok follower counts were read on the profile page.
            Facebook follower counts were read from Facebook’s public Page Plugin. Some of those Facebook figures are exact
            and some were already rounded; the rounded ones are shown as rounded. X follower counts were read from the X
            API.
          </p>
          <p>
            Instagram did not return a count to a direct check. {instagramTrackerCount} accounts are marked “via tracker.”
            Those follower counts are from DolphinRadar, whose latest daily row was labeled December 8, 2026. That label is
            likely a UTC date, because the
            pages were loaded on the evening of December 7. The other Instagram counts are marked “reported,{" "}
            {formatCountDate(feedspotGoldenList.updated)}.” Those are rounded figures from{" "}
            <a href={feedspotGoldenList.url} target="_blank" rel="noopener" className={textLinkClass}>
              {feedspotGoldenList.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            , which Feedspot dates as updated on November 23, 2026. The Feedspot page was loaded on{" "}
            {socialAccountsCheckedLabel}.
          </p>
          <p>
            When two accounts show the same count, they share a rank and are listed alphabetically. Golden Chronicle’s own
            channel, Leo Says No, is not included.
          </p>
          <p>
            Know a big Golden account we missed?{" "}
            <Link href="/contact" className={textLinkClass}>
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
