import Link from "next/link";
import { CitationLinks } from "@/components/tools/citation";
import { panelClass, textLinkClass } from "@/components/tools/tool-page";
import { buttonClass } from "@/components/ui";
import { quoteCompensationSentence, quoteLinks } from "@/data/pet-insurance-quotes";
import {
  carrierPlans,
  carriersLeftOut,
  collectCitations,
  disclaimerText,
  grlsNote,
  hipSurgeryIllustrationNote,
  illustrationAssumptions,
  illustrations,
  naphiaCommonClaims,
  ofaElbows,
  ofaHips,
  treatmentCosts,
  treatmentGaps,
} from "@/data/pet-insurance";

export function InsuranceDisclaimer({ id = "disclaimer", titleLevel = "h2" }: { id?: string; titleLevel?: "h2" | "h3" }) {
  const Title = titleLevel;
  return (
    <aside id={id} className="rounded-2xl border-2 border-[#143047] bg-[#f6e8c9] p-5 sm:p-7" aria-label="Disclaimer">
      <Title className="text-2xl text-[#143047]">Educational only</Title>
      <p className="mt-3 text-base leading-7">{disclaimerText}</p>
      <p className="mt-4 text-sm leading-6">
        <Link href="/affiliate-disclosure" className={textLinkClass}>Affiliate disclosure</Link>
      </p>
    </aside>
  );
}

function CellCopy({ text }: { text: string }) {
  const marker = "Not yet verified";
  if (!text.startsWith(marker)) {
    return <p className="mt-1 text-sm leading-6">{text}</p>;
  }
  const rest = text.slice(marker.length).replace(/^[:.]?\s*/, "");
  return (
    <p className="mt-1 text-sm leading-6">
      <strong>{marker}.</strong>
      {rest ? ` ${rest}` : null}
    </p>
  );
}

export function PlanComparison() {
  const healthy = carrierPlans.find((plan) => plan.id === "healthy-paws");
  const florida = healthy?.cells.find((cell) => cell.emphasis === "florida");
  const mostStates = healthy?.cells.find((cell) => cell.label === "Waiting periods");

  return (
    <section id="plan-features" aria-labelledby="plan-features-heading" className="space-y-6">
      <div>
        <h2 id="plan-features-heading" className="text-3xl text-[#143047]">Plan terms from official pages</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7">
          Carriers are listed alphabetically. The order is a finding aid for the sourced terms.
          Waiting periods below assume the condition is not pre-existing and shows up after the wait.
          Terms vary by state and change. The policy form controls. A cell marked “Not yet verified” was a gap in the December 6, 2026 review of official pages.
        </p>
      </div>

      {healthy && florida && mostStates ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border-2 border-[#143047] bg-[#f6e8c9] p-5">
            <h3 className="text-2xl text-[#143047]">Healthy Paws in Florida</h3>
            <p className="mt-2 text-sm font-semibold">This is the Florida wording, not the most-states rule.</p>
            <p className="mt-3 text-sm leading-6">{florida.text}</p>
            <CitationLinks citations={healthy.citations} />
          </article>
          <article className={`${panelClass}`}>
            <h3 className="text-2xl text-[#143047]">Healthy Paws in most states</h3>
            <p className="mt-3 text-sm leading-6">{mostStates.text}</p>
            <CitationLinks citations={healthy.citations} />
          </article>
        </div>
      ) : null}

      <div className="grid gap-4">
        {carrierPlans.map((plan) => (
          <article key={plan.id} id={`carrier-${plan.id}`} className={panelClass} aria-labelledby={`carrier-${plan.id}-title`}>
            <h3 id={`carrier-${plan.id}-title`} className="text-2xl text-[#143047]">{plan.name}</h3>
            {plan.note ? <p className="mt-2 text-sm leading-6">{plan.note}</p> : null}
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {plan.cells.map((cell) => (
                <div key={cell.label} className={cell.emphasis === "florida" ? "rounded-xl border border-[#143047] bg-[#f6e8c9] p-3 sm:col-span-2" : ""}>
                  <dt className="text-sm font-semibold text-[#143047]">{cell.label}</dt>
                  <dd><CellCopy text={cell.text} /></dd>
                </div>
              ))}
            </dl>
            <CitationLinks citations={plan.citations} />
          </article>
        ))}
      </div>
      <p className="text-sm leading-7">{carriersLeftOut}</p>
    </section>
  );
}

export function TreatmentContext() {
  return (
    <section id="treatment-costs" aria-labelledby="treatment-heading" className="space-y-6">
      <div>
        <h2 id="treatment-heading" className="text-3xl text-[#143047]">Treatment costs and breed context</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7">
          These are published cost figures and orthopedic statistics. They are not a typical Golden Retriever bill, and they are not claims estimates.
          Region, hospital, and what the bill includes all change the number.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {treatmentCosts.map((cost) => (
          <article key={cost.id} className={panelClass}>
            <h3 className="text-xl text-[#143047]">{cost.condition}</h3>
            <p className="mt-2 text-2xl font-semibold text-[#143047]">{cost.figure}</p>
            <p className="mt-3 text-sm leading-6">{cost.what}</p>
            <CitationLinks citations={cost.citations} />
          </article>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {treatmentGaps.map((cost) => (
          <article key={cost.id} className={panelClass}>
            <h3 className="text-xl text-[#143047]">{cost.condition}</h3>
            <p className="mt-2 text-lg font-semibold">Not yet verified</p>
            <p className="mt-3 text-sm leading-6">{cost.what}</p>
            <CitationLinks citations={cost.citations} />
          </article>
        ))}
      </div>

      <section className={panelClass} aria-labelledby="illustration-heading">
        <h3 id="illustration-heading" className="text-2xl text-[#143047]">Illustrative arithmetic, not a claim and not a premium</h3>
        <p className="mt-3 text-sm leading-7">
          The rows below apply one example plan shape to sourced treatment figures: a {illustrationAssumptions.deductible} and {illustrationAssumptions.reimbursement}.
          MoneyGeek used that deductible and reimbursement in its model. Golden Chronicle is not offering that shape, and the result is not a monthly price.
        </p>
        <p className="mt-3 text-sm leading-7">{illustrationAssumptions.limitNote} {illustrationAssumptions.eligibility}</p>
        <p className="mt-3 text-sm leading-7">
          When the sourced bill is above the deductible, the owner’s share in this example is the deductible plus 20% of what remains, and the insurer’s share is 80% of what remains.
          When the bill is below the deductible, the owner pays the bill.
        </p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Illustrative owner and insurer shares. Scroll sideways if needed.">
          <table className="tool-table min-w-[40rem]">
            <caption className="text-left text-sm font-semibold text-[#143047]">
              Illustrative shares under a $500 deductible and 80% reimbursement
            </caption>
            <thead>
              <tr>
                <th scope="col">Sourced figure used as the bill</th>
                <th scope="col">Bill</th>
                <th scope="col">Owner’s share in this example</th>
                <th scope="col">Insurer’s share in this example</th>
              </tr>
            </thead>
            <tbody>
              {illustrations.map((row) => (
                <tr key={row.id}>
                  <th scope="row">
                    {row.condition}
                    <span className="mt-1 block font-normal">{row.arithmetic}</span>
                  </th>
                  <td className="tabular-nums">{row.sourcedBill}</td>
                  <td className="tabular-nums">{row.ownerShare}</td>
                  <td className="tabular-nums">{row.insurerShare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-7">{hipSurgeryIllustrationNote}</p>
        <CitationLinks citations={illustrations.flatMap((row) => [...row.citations]).filter((citation, index, list) => list.findIndex((item) => item.id === citation.id) === index)} />
      </section>

      <section className={panelClass} aria-labelledby="ofa-heading">
        <h3 id="ofa-heading" className="text-2xl text-[#143047]">OFA hip and elbow statistics for Golden Retrievers</h3>
        <p className="mt-3 text-sm leading-7">
          Orthopedic Foundation for Animals, Golden Retriever hips, rank {ofaHips.rank}, {ofaHips.evaluations} evaluations.
          These shares are not prices.
        </p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="OFA Golden Retriever hip grades. Scroll sideways if needed.">
          <table className="tool-table min-w-[28rem]">
            <caption className="text-left text-sm font-semibold text-[#143047]">Share of Golden Retriever hip evaluations</caption>
            <thead>
              <tr>
                <th scope="col">OFA grade group</th>
                <th scope="col">Share of evaluations</th>
              </tr>
            </thead>
            <tbody>
              {ofaHips.rows.map((row) => (
                <tr key={row.grade}>
                  <th scope="row">{row.grade}</th>
                  <td className="tabular-nums">{row.share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-7">{ofaHips.caveat}</p>
        <p className="mt-3 text-sm leading-7">
          Elbows, same database: {ofaElbows.evaluations} evaluations, {ofaElbows.normal} normal and {ofaElbows.abnormal} abnormal
          {" "}({ofaElbows.grades.map((grade) => `${grade.grade} ${grade.share}`).join(", ")}). {ofaElbows.caveat}
        </p>
        <CitationLinks citations={ofaHips.citations} />
      </section>

      <section className={panelClass} aria-labelledby="grls-heading">
        <h3 id="grls-heading" className="text-2xl text-[#143047]">Why cancer and orthopedic terms come up</h3>
        <p className="mt-3 text-sm leading-7">{grlsNote.text}</p>
        <CitationLinks citations={grlsNote.citations} />
        <p className="mt-4 text-sm leading-7">{naphiaCommonClaims.note}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 marker:text-[#d9a441]">
          {naphiaCommonClaims.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <CitationLinks citations={naphiaCommonClaims.citations} />
      </section>
    </section>
  );
}

export function QuoteSection() {
  return (
    <section id="get-a-quote" aria-labelledby="quote-heading" className="space-y-6">
      <div>
        <h2 id="quote-heading" className="text-3xl text-[#143047]">Quote on the insurer’s site</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7">
          A quote comes from the insurer, not from Golden Chronicle. These buttons open each carrier’s own quote page.
          They are not affiliate tracking links today. If an approved affiliate link replaces one later, the compensation sentence still applies.
          Alphabetical order is not a ranking. No Spot premium is shown.
        </p>
      </div>
      <InsuranceDisclaimer id="disclaimer-quotes" titleLevel="h3" />
      <ul className="grid gap-4 lg:grid-cols-2">
        {quoteLinks.map((link) => (
          <li key={link.id} className={panelClass}>
            <h3 className="text-xl text-[#143047]">{link.name}</h3>
            <a
              href={link.url}
              rel="sponsored nofollow noopener noreferrer"
              target="_blank"
              className={`${buttonClass} mt-4 w-full sm:w-auto`}
            >
              Get a quote on {link.name}’s site
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-3 text-sm leading-6">
              {quoteCompensationSentence}{" "}
              <Link href="/affiliate-disclosure" className="text-[#143047] underline decoration-[#9a6b22] underline-offset-4">
                Affiliate disclosure
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SourceIndex() {
  const citations = collectCitations();
  return (
    <section id="sources" aria-labelledby="source-index-heading" className={panelClass}>
      <h2 id="source-index-heading" className="text-2xl text-[#143047]">Sources on this page</h2>
      <p className="mt-3 text-sm leading-7">
        Last reviewed December 6, 2026. If a source cannot be re-found, or its number changes, the old figure should come down.
      </p>
      <CitationLinks citations={citations} />
    </section>
  );
}
