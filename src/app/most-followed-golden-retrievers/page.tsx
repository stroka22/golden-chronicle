import Link from "next/link";
import { PageIntro } from "@/components/article-parts";
import { GuideBreadcrumbs } from "@/components/guide-breadcrumbs";
import { HistoryMore } from "@/components/history-links";
import { guides } from "@/content/guides";
import { absoluteUrl, JsonLd, websiteId } from "@/components/json-ld";
import { SocialRankings } from "@/components/social-rankings";
import {
  feedspotGoldenList,
  formatCountDate,
  formatCountSum,
  rankedCreators,
  socialAccounts,
  socialAccountsCheckedLabel,
  socialAccountsDescription,
  socialAccountsLastChecked,
  socialAccountsPath,
  socialAccountsTitle,
  tuckerMemorial,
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

function creatorJsonList() {
  const rows = rankedCreators("all");
  return {
    "@type": "ItemList",
    name: "Golden Retriever creators ranked by combined following",
    numberOfItems: rows.length,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: rows.map(({ card, rank }) => {
      const primary = card.accounts[0];
      return {
        "@type": "ListItem",
        position: rank,
        name: card.name,
        url: primary?.profileUrl,
        ...(card.avatarUrl ? { image: card.avatarUrl } : {}),
        description: [
          card.dogsLabel ? `Dogs: ${card.dogsLabel}` : null,
          `${formatCountSum(card.total)} combined followers across ${card.accounts.length} platforms`,
          card.description,
          card.memorial === "tucker" ? `${tuckerMemorial.before} ${tuckerMemorial.sourceLabel}. ${tuckerMemorial.after}` : null,
        ]
          .filter(Boolean)
          .join(". "),
      };
    }),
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
    mainEntity: creatorJsonList(),
  };
}

export default function MostFollowedGoldenRetrieversPage() {
  return (
    <div data-page="social-rankings" className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={socialJsonLd()} />
      <GuideBreadcrumbs href={socialAccountsPath} title={socialAccountsTitle} />
      <div className="mt-6">
        <PageIntro kicker="Social accounts" title={socialAccountsTitle}>
          <p>
            Some Golden Retrievers have large public followings. Each card is one creator’s Goldens, with every platform
            where that same creator was checked.
          </p>
          <p>
            Each platform count is the figure the source showed on {socialAccountsCheckedLabel}, including numbers a
            platform had already rounded. The large number on a card is the sum of those figures. It is not a count of
            unique people, because audiences overlap, and a tracker or reported figure is marked on its badge.
          </p>
        </PageIntro>
      </div>

      <SocialRankings />

      <section id="how-counts-were-gathered" aria-labelledby="method-heading" className="mt-16 scroll-mt-24 max-w-2xl">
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
            A card’s large total adds the platform figures shown on that card. Where a platform printed a rounded number,
            that rounded number is what gets added. If any figure came from a tracker or from Feedspot, the badge says so
            and the card notes that the total includes it. People often follow the same dogs on more than one platform, so
            the total is not an audience of separate people. When two cards have the same total, they share a rank and are
            listed alphabetically. Golden Chronicle’s own channel, Leo Says No, is not included.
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
      <HistoryMore href={socialAccountsPath} guide={guides.find((item) => item.href === socialAccountsPath)} />
    </div>
  );
}
