import type { ReactNode } from "react";
import { AccountAvatar } from "@/components/account-avatar";
import {
  creatorPlatforms,
  dogLabel,
  listingHeading,
  organizationSection,
  rankedAccounts,
  rankedOrganizations,
  socialAccountsAsOfLabel,
  socialAccountsLastChecked,
  tuckerMemorial,
  verificationLabel,
  withRanks,
  type SocialAccount,
} from "@/content/social-accounts";

const textLinkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const jumpLinkClass =
  "inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={textLinkClass}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function TuckerNote() {
  return (
    <p className="mt-3 border-l-2 border-[var(--gc-gold)] pl-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
      {tuckerMemorial.before} <ExternalLink href={tuckerMemorial.sourceUrl}>{tuckerMemorial.sourceLabel}</ExternalLink>.{" "}
      {tuckerMemorial.after}
    </p>
  );
}

function AccountDetails({ account }: { account: SocialAccount }) {
  const heading = listingHeading(account);
  const dogs = dogLabel(account);

  return (
    <div className="flex items-start gap-3">
      <AccountAvatar name={heading} src={account.avatarUrl} href={account.profileUrl} />
      <div className="min-w-0">
      <p className="font-serif text-xl text-[var(--gc-brown-deep)]">{heading}</p>
      {account.accountName !== heading ? (
        <p className="mt-1 text-sm text-[var(--gc-brown-soft)]">{account.accountName}</p>
      ) : null}
      {dogs && dogs !== heading ? <p className="mt-1 text-sm text-[var(--gc-brown-deep)]">Dogs: {dogs}</p> : null}
      {account.owner ? <p className="mt-1 text-sm text-[var(--gc-brown-deep)]">Creator: {account.owner}</p> : null}
      <p className="mt-1">
        <ExternalLink href={account.profileUrl}>{account.handle}</ExternalLink>
      </p>
      {account.description ? (
        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">{account.description}</p>
      ) : null}
      {account.caveat ? <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">{account.caveat}</p> : null}
      {account.memorial === "tucker" ? <TuckerNote /> : null}
      </div>
    </div>
  );
}

function CountBlock({ account, align }: { account: SocialAccount; align: "start" | "end" }) {
  const label = verificationLabel(account);
  const alignment = align === "end" ? "text-right" : "text-left";

  return (
    <p className={alignment}>
      <span className="block font-serif text-2xl tabular-nums text-[var(--gc-brown-deep)]">{account.countDisplay}</span>
      <span className="mt-1 block text-sm text-[var(--gc-brown-soft)]">{account.countType}</span>
      {label && account.sourceUrl ? (
        <span className="mt-1 block text-sm">
          <ExternalLink href={account.sourceUrl}>
            <span className="sr-only">Count source: </span>
            {label}
          </ExternalLink>
        </span>
      ) : null}
    </p>
  );
}

function RankedTable({
  caption,
  countHeading,
  rows,
}: {
  caption: string;
  countHeading: string;
  rows: { account: SocialAccount; rank: number }[];
}) {
  return (
    <>
      <div className="mt-6 hidden lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-[var(--gc-line)] text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              <th scope="col" className="w-16 py-3 pr-3 font-sans">
                Rank
              </th>
              <th scope="col" className="py-3 pr-4 font-sans">
                Account
              </th>
              <th scope="col" className="w-44 py-3 text-right font-sans">
                {countHeading}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ account, rank }) => (
              <tr key={account.id} className="border-b border-[rgba(217,164,65,0.28)] align-top">
                <td className="py-5 pr-3 font-serif text-2xl tabular-nums text-[var(--gc-brown-deep)]">{rank}</td>
                <th scope="row" className="py-5 pr-4 text-left font-normal">
                  <AccountDetails account={account} />
                </th>
                <td className="py-5">
                  <CountBlock account={account} align="end" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-6 grid gap-4 lg:hidden">
        {rows.map(({ account, rank }) => (
          <li key={account.id} className="rounded-2xl border border-[var(--gc-line)] bg-white/70 p-4">
            <div className="flex items-start justify-between gap-4">
              <p className="font-serif text-2xl tabular-nums text-[var(--gc-brown-deep)]">
                <span className="sr-only">Rank </span>
                {rank}
              </p>
              <CountBlock account={account} align="end" />
            </div>
            <div className="mt-3">
              <AccountDetails account={account} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function AsOfLine() {
  return (
    <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">
      As of <time dateTime={socialAccountsLastChecked}>{socialAccountsAsOfLabel}</time>.
    </p>
  );
}

export function SocialRankings() {
  return (
    <div className="mt-10">
      <nav aria-label="On this page">
        <ul className="flex flex-wrap gap-2">
          {creatorPlatforms.map((platform) => (
            <li key={platform.id}>
              <a
                href={`#${platform.id}`}
                className={jumpLinkClass}
              >
                {platform.title}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`#${organizationSection.id}`}
              className={jumpLinkClass}
            >
              {organizationSection.title}
            </a>
          </li>
          <li>
            <a
              href="#how-counts-were-gathered"
              className={jumpLinkClass}
            >
              How counts were gathered
            </a>
          </li>
        </ul>
      </nav>

      {creatorPlatforms.map((platform) => {
        const rows = withRanks(rankedAccounts(platform.id));
        const countHeading = platform.id === "youtube" ? "Subscribers" : "Followers";
        return (
          <section key={platform.id} id={platform.id} aria-labelledby={`${platform.id}-heading`} className="mt-14 scroll-mt-6">
            <h2 id={`${platform.id}-heading`} className="text-3xl text-[var(--gc-brown-deep)]">
              {platform.title}
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{platform.summary}</p>
            <AsOfLine />
            <RankedTable
              caption={`${platform.title}, ranked by ${countHeading.toLowerCase()}, as of ${socialAccountsAsOfLabel}`}
              countHeading={countHeading}
              rows={rows}
            />
          </section>
        );
      })}

      <section
        id={organizationSection.id}
        aria-labelledby="organizations-heading"
        className="mt-14 scroll-mt-6"
      >
        <h2 id="organizations-heading" className="text-3xl text-[var(--gc-brown-deep)]">
          {organizationSection.title}
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{organizationSection.summary}</p>
        <AsOfLine />
        <RankedTable
          caption={`${organizationSection.title}, ranked by Facebook followers, as of ${socialAccountsAsOfLabel}`}
          countHeading="Followers"
          rows={withRanks(rankedOrganizations())}
        />
      </section>
    </div>
  );
}
