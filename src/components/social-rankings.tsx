import type { ReactNode } from "react";
import { AccountAvatar } from "@/components/account-avatar";
import { CreatorFilters } from "@/components/creator-filters";
import {
  creatorSortCount,
  formatCountSum,
  organizationSection,
  platformOrder,
  rankedCreators,
  rankedOrganizations,
  socialAccountsAsOfLabel,
  socialAccountsLastChecked,
  tuckerMemorial,
  verificationLabel,
  withRanks,
  type CreatorFilter,
  type SocialAccount,
  type SocialPlatformId,
} from "@/content/social-accounts";

const textLinkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const filters: { id: CreatorFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "youtube", label: "YouTube" },
  { id: "tiktok", label: "TikTok" },
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  { id: "x", label: "X" },
];

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={textLinkClass}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function PlatformGlyph({ id }: { id: string }) {
  const common = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "size-3.5 shrink-0",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (id === "youtube") {
    return (
      <svg {...common}>
        <rect x="3" y="6.5" width="18" height="11" rx="2.5" />
        <path d="M11 10v4.2l4-2.1z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "tiktok") {
    return (
      <svg {...common}>
        <path d="M14 6.5v8.2a3.2 3.2 0 1 1-2.2-3.05" />
        <path d="M14 6.5c.6 1.8 2 3 3.8 3.3" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.4" />
        <circle cx="16.6" cy="7.4" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "facebook") {
    return (
      <svg {...common}>
        <path d="M14.2 20v-6.2h2.1l.3-2.4h-2.4V9.8c0-.7.2-1.2 1.2-1.2H16.7V6.5c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6v2.4H8.8v2.4h2.3V20" />
      </svg>
    );
  }
  if (id === "x") {
    return (
      <svg {...common}>
        <path d="M6 6.5 18 17.5M18 6.5 6 17.5" />
      </svg>
    );
  }
  return null;
}

function platformTitle(id: SocialPlatformId) {
  if (id === "youtube") return "YouTube";
  if (id === "tiktok") return "TikTok";
  if (id === "instagram") return "Instagram";
  if (id === "facebook") return "Facebook";
  return "X";
}

function TuckerNote() {
  return (
    <p className="mt-3 border-l-2 border-[var(--gc-gold)] pl-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
      {tuckerMemorial.before} <ExternalLink href={tuckerMemorial.sourceUrl}>{tuckerMemorial.sourceLabel}</ExternalLink>.{" "}
      {tuckerMemorial.after}
    </p>
  );
}

function totalLine(card: { total: number; accounts: SocialAccount[] }) {
  const platforms = card.accounts.length;
  const sum = formatCountSum(card.total);
  if (platforms === 1) {
    const only = card.accounts[0];
    return `${only?.countDisplay ?? sum} ${only?.countType ?? "followers"}`;
  }
  return `${sum} followers across ${platforms} platforms`;
}

const chipClass =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[var(--gc-line)] bg-white/70 px-3.5 text-sm font-semibold text-[var(--gc-accent)] no-underline transition-colors duration-200 aria-pressed:border-[var(--gc-gold)] aria-pressed:bg-[var(--gc-gold)] aria-pressed:text-[var(--gc-brown-deep)]";

export function SocialRankings() {
  const ranked = rankedCreators("all");
  const organizations = withRanks(rankedOrganizations());

  return (
    <div className="mt-10">
      <CreatorFilters>
        <div className="sticky top-0 z-20 -mx-4 overflow-hidden border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.94)] backdrop-blur-sm sm:-mx-8">
          <div className="overflow-x-auto px-4 py-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
            <div role="group" aria-label="Filter by platform" className="flex w-max gap-2">
              {filters.map((filter) => (
                <a
                  key={filter.id}
                  id={`filter-${filter.id}`}
                  href={`#filter-${filter.id}`}
                  role="button"
                  data-creator-filter={filter.id}
                  aria-pressed={filter.id === "all"}
                  className={chipClass}
                >
                  {filter.id === "all" ? null : <PlatformGlyph id={filter.id} />}
                  <span>{filter.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </CreatorFilters>

      <h2 className="mt-8 text-3xl text-[var(--gc-brown-deep)]">Creators</h2>
      <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
        Ranked by the sum of the counts printed on each card. Choose a platform to see only the creators on it, ranked by
        that platform’s count.
      </p>
      <ol id="creator-grid" className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ranked.map(({ card, rank }) => {
          const profileForAvatar = card.accounts.find((account) => account.avatarUrl)?.profileUrl ?? card.accounts[0]?.profileUrl ?? "#";
          const counts = Object.fromEntries(platformOrder.map((platform) => [platform, creatorSortCount(card, platform)])) as Record<
            SocialPlatformId,
            number
          >;
          return (
            <li
              key={card.id}
              data-creator-card
              data-name={card.name}
              data-platforms={card.accounts.map((account) => account.platform).join(" ")}
              data-count-all={card.total}
              data-count-youtube={counts.youtube}
              data-count-tiktok={counts.tiktok}
              data-count-instagram={counts.instagram}
              data-count-facebook={counts.facebook}
              data-count-x={counts.x}
              className="flex h-full flex-col rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4"
            >
              <div className="flex items-start gap-3">
                <p className="font-serif text-2xl tabular-nums text-[var(--gc-brown-deep)]">
                  <span className="sr-only">Rank </span>
                  <span data-rank>{rank}</span>
                </p>
                <AccountAvatar name={card.name} src={card.avatarUrl} href={profileForAvatar} />
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl text-[var(--gc-brown-deep)]">{card.name}</h3>
                  {card.dogsLabel && card.dogsLabel !== card.name ? (
                    <p className="mt-1 text-sm text-[var(--gc-brown-deep)]">Dogs: {card.dogsLabel}</p>
                  ) : null}
                  {card.owner ? <p className="mt-1 text-sm text-[var(--gc-brown-deep)]">Creator: {card.owner}</p> : null}
                </div>
              </div>
              {card.description ? <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{card.description}</p> : null}
              {card.caveat ? <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{card.caveat}</p> : null}
              <p className="mt-3 font-serif text-2xl text-[var(--gc-brown-deep)]">{totalLine(card)}</p>
              {card.hasIndirectCount ? (
                <p className="mt-1 text-xs leading-5 text-[var(--gc-brown-soft)]">Includes a tracker or reported count.</p>
              ) : null}
              <ul className="mt-3 flex flex-wrap gap-2">
                {card.accounts.map((account) => {
                  const label = verificationLabel(account);
                  return (
                    <li key={account.id}>
                      <a
                        href={account.profileUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--gc-line)] bg-[var(--gc-surface)] px-3 text-sm font-semibold text-[var(--gc-accent)] no-underline"
                      >
                        <PlatformGlyph id={account.platform} />
                        <span className="sr-only">{platformTitle(account.platform)} </span>
                        <span className="tabular-nums">{account.countDisplay}</span>
                        {label ? <span className="text-xs font-medium text-[var(--gc-brown-soft)]">{label}</span> : null}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              {card.memorial === "tucker" ? <TuckerNote /> : null}
            </li>
          );
        })}
      </ol>

      <section id={organizationSection.id} aria-labelledby="organizations-heading" className="mt-16">
        <h2 id="organizations-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          {organizationSection.title}
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{organizationSection.summary}</p>
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">
          As of <time dateTime={socialAccountsLastChecked}>{socialAccountsAsOfLabel}</time>.
        </p>
        <ol className="mt-6 grid gap-3">
          {organizations.map(({ account, rank }) => (
            <li key={account.id} className="rounded-2xl border border-[var(--gc-line)] bg-white/70 p-4">
              <div className="flex items-start gap-3">
                <p className="font-serif text-2xl tabular-nums text-[var(--gc-brown-deep)]">{rank}</p>
                <AccountAvatar name={account.accountName} src={account.avatarUrl} href={account.profileUrl} />
                <div className="min-w-0">
                  <h3 className="font-serif text-xl text-[var(--gc-brown-deep)]">{account.accountName}</h3>
                  <p className="mt-1 text-sm text-[var(--gc-brown-soft)]">{account.description}</p>
                  <p className="mt-2">
                    <ExternalLink href={account.profileUrl}>
                      {account.handle} · {account.countDisplay} {account.countType}
                    </ExternalLink>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
