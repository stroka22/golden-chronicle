"use client";

import { useId, useState, type ReactNode } from "react";
import { CitationLinks } from "@/components/tools/citation";
import { panelClass } from "@/components/tools/tool-page";
import { inputClass, labelClass } from "@/components/ui";
import {
  ageChoices,
  ageLabel,
  enrollmentNotes,
  forbesAge3Neighbors,
  forbesAllDogByAge,
  forbesFlorida,
  goldenAgeRows,
  goldenPooledRows,
  insurifyAllDogAges,
  naphiaBenchmark,
  nerdWalletAgeDirection,
  pawlicySamples,
  rowMatchesAge,
  zipHighlight,
  type AgeId,
  type PublishedRow,
} from "@/data/pet-insurance";

function MatchNote({ children }: { children: string }) {
  return <p className="mt-2 text-sm font-semibold text-[#143047]">{children}</p>;
}

function Figures({ figures }: { figures: PublishedRow["figures"] }) {
  return (
    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
      {figures.map((bit) => (
        <div key={bit.label} className="rounded-xl bg-white/80 px-3 py-2">
          <dt className="text-sm text-[var(--gc-brown-soft)]">{bit.label}</dt>
          <dd className="text-2xl font-semibold text-[#143047] tabular-nums">{bit.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function PublishedCard({ row, age }: { row: PublishedRow; age: AgeId | "" }) {
  const match = rowMatchesAge(row.ages, age);
  return (
    <article className={`rounded-2xl border p-4 sm:p-5 ${match ? "border-[#143047] bg-[#f6e8c9]" : "border-[#e4d3b0] bg-[#fcf7ee]"}`}>
      <h3 className="text-xl text-[#143047]">{row.label}</h3>
      {match ? <MatchNote>Matches this age. Published third-party estimate, not a quote.</MatchNote> : null}
      <Figures figures={row.figures} />
      <p className="mt-3 text-sm leading-6">{row.method}</p>
      <CitationLinks citations={row.citations} />
    </article>
  );
}

function ScrollTable({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={`${label}. Scroll sideways if the table is wider than the screen.`}>
      <table className="tool-table min-w-[36rem]">{children}</table>
    </div>
  );
}

function summaryText(age: AgeId | "", zip: string) {
  const zipState = zipHighlight(zip);
  const parts: string[] = [];
  if (!age) {
    parts.push("Choose an age to mark the published rows that use that age. Nothing is calculated from the age.");
  } else {
    const matches = goldenAgeRows.filter((row) => rowMatchesAge(row.ages, age));
    if (matches.length === 0) {
      parts.push(`No Golden Retriever premium in these sources is published for ${ageLabel(age)}. This page does not estimate one.`);
    } else {
      parts.push(`Marked Golden Retriever rows for ${ageLabel(age)}: ${matches.map((row) => row.label).join("; ")}.`);
    }
    parts.push("Marked rows are published third-party estimates, not a quote.");
  }
  if (zipState === "invalid") {
    parts.push("Enter a 5-digit ZIP or leave the field blank. A ZIP is not used to price a policy.");
  } else if (zipState === "florida") {
    parts.push("This ZIP marks Forbes’ published Florida all-dog average. That figure is not a Golden Retriever price and not a price for the ZIP.");
  } else if (zipState === "other") {
    parts.push("No published Golden Retriever premium for a single ZIP is in the sources reviewed on December 6, 2026. Pawlicy’s city ranges are not matched to this ZIP.");
  }
  parts.push("NAPHIA’s $836 per year stays on the page as the all-dog benchmark. It is not a price for the age or ZIP you entered.");
  return parts.join(" ");
}

export function PetInsuranceCosts() {
  const [age, setAge] = useState<AgeId | "">("");
  const [zip, setZip] = useState("");
  const ageId = useId();
  const zipId = useId();
  const zipHintId = useId();
  const zipState = zipHighlight(zip);
  const florida = zipState === "florida";
  const age3 = age === "year-3";
  const notes = enrollmentNotes.filter((note) => age !== "" && note.ages.includes(age));

  return (
    <section id="published-costs" aria-labelledby="published-costs-heading" className="space-y-6">
      <div>
        <h2 id="published-costs-heading" className="text-3xl text-[#143047]">Published cost context</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7">
          Pick an age to mark the published Golden Retriever rows that use that age. The optional ZIP does not create a price.
          A code from 32000 through 34999 only marks Forbes’ published Florida average for all dogs. Studies used different deductibles,
          limits, and methods. They are shown side by side and are not blended into one Golden Chronicle premium.
        </p>
      </div>

      <form className={panelClass} onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass} htmlFor={ageId}>
            Age
            <select
              id={ageId}
              className={inputClass}
              value={age}
              onChange={(event) => setAge(event.target.value as AgeId | "")}
            >
              <option value="">Select an age</option>
              {ageChoices.map((choice) => (
                <option key={choice.id} value={choice.id}>{choice.label}</option>
              ))}
            </select>
            <span className="font-normal leading-6 text-[var(--gc-brown-soft)]">Used only to mark matching published rows.</span>
          </label>
          <label className={labelClass} htmlFor={zipId}>
            ZIP code, optional
            <input
              id={zipId}
              className={inputClass}
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={10}
              value={zip}
              aria-describedby={zipHintId}
              aria-invalid={zipState === "invalid"}
              onChange={(event) => setZip(event.target.value)}
            />
            <span id={zipHintId} className="font-normal leading-6 text-[var(--gc-brown-soft)]">
              Not sent anywhere. Not used to calculate a premium.
            </span>
          </label>
        </div>
        <p className="mt-4 text-sm leading-7" role="status" aria-live="polite">{summaryText(age, zip)}</p>
        {notes.map((note) => (
          <p key={note.text} className="mt-3 text-sm leading-7">{note.text}</p>
        ))}
      </form>

      <section className={panelClass} aria-labelledby="naphia-heading">
        <h3 id="naphia-heading" className="text-2xl text-[#143047]">All-dog benchmark, not a Golden Retriever price</h3>
        <p className="mt-3 text-sm leading-7">
          U.S. average annual premium per insured dog, every breed and age mixed together, for policies actually in force.
          This is not the average for a Golden Retriever and not the average for the age you selected.
        </p>
        <p className="mt-4 text-3xl font-semibold text-[#143047] tabular-nums">$836 per year</p>
        <p className="mt-2 text-sm leading-7">{naphiaBenchmark.monthlyNote}</p>
        <ScrollTable label="NAPHIA U.S. dog premiums">
          <caption className="text-left text-sm font-semibold text-[#143047]">NAPHIA U.S. average annual premium per dog</caption>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Dogs 2024</th>
              <th scope="col">Dogs 2025</th>
              <th scope="col">Change</th>
            </tr>
          </thead>
          <tbody>
            {naphiaBenchmark.products.map((product) => (
              <tr key={product.product}>
                <th scope="row">{product.product}</th>
                <td className="tabular-nums">{product.y2024}</td>
                <td className="tabular-nums">{product.y2025}</td>
                <td className="tabular-nums">{product.yoy}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p className="mt-3 text-sm leading-7">{naphiaBenchmark.context}</p>
        <CitationLinks citations={naphiaBenchmark.citations} />
      </section>

      <section aria-labelledby="golden-rows-heading" className="space-y-4">
        <h3 id="golden-rows-heading" className="text-2xl text-[#143047]">Golden Retriever figures, by the age each source used</h3>
        <p className="text-sm leading-7">
          Each card is one published study. A marked card matches the age you selected. An unmarked card is still a real published figure for a different age.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          {goldenAgeRows.map((row) => <PublishedCard key={row.id} row={row} age={age} />)}
        </div>
      </section>

      <section aria-labelledby="pawlicy-heading" className={panelClass}>
        <h3 id="pawlicy-heading" className="text-2xl text-[#143047]">Pawlicy sample ranges, two ages and three places</h3>
        <p className="mt-3 text-sm leading-7">{pawlicySamples.note}</p>
        <ScrollTable label="Pawlicy Golden Retriever sample ranges">
          <caption className="text-left text-sm font-semibold text-[#143047]">
            Pawlicy Advisor monthly ranges, 80% reimbursement, unlimited coverage, $500 deductible
          </caption>
          <thead>
            <tr>
              <th scope="col">Location</th>
              <th scope="col" className={age === "months-6" ? "bg-[#f6e8c9]" : undefined}>
                6 months old
                {age === "months-6" ? <span className="mt-1 block font-semibold">Matches this age</span> : null}
              </th>
              <th scope="col" className={age === "year-5" ? "bg-[#f6e8c9]" : undefined}>
                5 years old
                {age === "year-5" ? <span className="mt-1 block font-semibold">Matches this age</span> : null}
              </th>
            </tr>
          </thead>
          <tbody>
            {pawlicySamples.rows.map((row) => (
              <tr key={row.location}>
                <th scope="row">{row.location}</th>
                <td className={`tabular-nums ${age === "months-6" ? "bg-[#f6e8c9]" : ""}`}>{row.sixMonths}</td>
                <td className={`tabular-nums ${age === "year-5" ? "bg-[#f6e8c9]" : ""}`}>{row.fiveYears}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <CitationLinks citations={pawlicySamples.citations} />
      </section>

      <section aria-labelledby="pooled-heading" className="space-y-4">
        <h3 id="pooled-heading" className="text-2xl text-[#143047]">Golden Retriever figures that are not one age</h3>
        <p className="text-sm leading-7">These stay unmarked when you pick an age, because the sources pooled ages or mixed age with location.</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {goldenPooledRows.map((row) => <PublishedCard key={row.id} row={row} age="" />)}
        </div>
      </section>

      <section aria-labelledby="all-dog-heading" className="space-y-4">
        <h3 id="all-dog-heading" className="text-2xl text-[#143047]">All-dog figures, for context only</h3>
        <p className="text-sm leading-7">
          These dollars are not Golden Retriever prices. A mark means the source’s age or state lines up with what you entered. It does not convert the figure into a Golden premium.
        </p>

        <article className={`${panelClass} ${florida ? "border-[#143047] bg-[#f6e8c9]" : ""}`}>
          <h4 className="text-xl text-[#143047]">Forbes Advisor, Florida, all dogs</h4>
          {florida ? <MatchNote>Matches a Florida ZIP. Not a Golden Retriever price, and not a price for that ZIP.</MatchNote> : null}
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-[var(--gc-brown-soft)]">$5,000 annual limit</dt>
              <dd className="text-2xl font-semibold tabular-nums">{forbesFlorida.limit5k}</dd>
            </div>
            <div>
              <dt className="text-sm text-[var(--gc-brown-soft)]">Unlimited annual limit</dt>
              <dd className="text-2xl font-semibold tabular-nums">{forbesFlorida.unlimited}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm leading-7">{forbesFlorida.note}</p>
          <CitationLinks citations={forbesFlorida.citations} />
        </article>

        <article className={panelClass}>
          <h4 className="text-xl text-[#143047]">Forbes Advisor, all dogs by age</h4>
          <p className="mt-3 text-sm leading-7">{forbesAllDogByAge.note}</p>
          <ScrollTable label="Forbes all-dog averages by age">
            <caption className="text-left text-sm font-semibold text-[#143047]">Forbes all-dog monthly averages. Not Golden Retriever prices.</caption>
            <thead>
              <tr>
                <th scope="col">Age</th>
                <th scope="col">$5,000 limit</th>
                <th scope="col">Unlimited</th>
              </tr>
            </thead>
            <tbody>
              {forbesAllDogByAge.rows.map((row) => {
                const match = rowMatchesAge(row.ages, age);
                return (
                  <tr key={row.label} className={match ? "bg-[#f6e8c9]" : undefined}>
                    <th scope="row">
                      {row.label}
                      {match ? <span className="mt-1 block text-sm font-semibold">Matches this age. Not a Golden price.</span> : null}
                    </th>
                    <td className="tabular-nums">{row.limit5k}</td>
                    <td className="tabular-nums">{row.unlimited}</td>
                  </tr>
                );
              })}
            </tbody>
          </ScrollTable>
          <CitationLinks citations={forbesAllDogByAge.citations} />
        </article>

        <article className={`${panelClass} ${age3 ? "border-[#143047] bg-[#f6e8c9]" : ""}`}>
          <h4 className="text-xl text-[#143047]">Forbes Advisor, other age-3 categories at a $5,000 limit</h4>
          {age3 ? <MatchNote>Matches age 3. Not Golden Retriever prices.</MatchNote> : null}
          <p className="mt-3 text-sm leading-7">{forbesAge3Neighbors.note}</p>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            {forbesAge3Neighbors.rows.map((row) => (
              <li key={row.label} className="flex flex-wrap justify-between gap-2 border-b border-[#e4d3b0] py-2">
                <span>{row.label}</span>
                <span className="font-semibold tabular-nums">{row.figure}</span>
              </li>
            ))}
          </ul>
          <CitationLinks citations={forbesAge3Neighbors.citations} />
        </article>

        <article className={panelClass}>
          <h4 className="text-xl text-[#143047]">NerdWallet, age 2 and age 8, not Golden Retrievers</h4>
          <p className="mt-3 text-sm leading-7">{nerdWalletAgeDirection.note}</p>
          <ScrollTable label="NerdWallet age 2 and age 8 samples, not Golden Retrievers">
            <caption className="text-left text-sm font-semibold text-[#143047]">Monthly samples. Not Golden Retriever prices.</caption>
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col" className={age === "year-2" ? "bg-[#f6e8c9]" : undefined}>
                  Age 2
                  {age === "year-2" ? <span className="mt-1 block font-semibold">Matches this age. Not a Golden price.</span> : null}
                </th>
                <th scope="col" className={age === "year-8" ? "bg-[#f6e8c9]" : undefined}>
                  Age 8
                  {age === "year-8" ? <span className="mt-1 block font-semibold">Matches this age. Not a Golden price.</span> : null}
                </th>
              </tr>
            </thead>
            <tbody>
              {nerdWalletAgeDirection.rows.map((row) => (
                <tr key={row.company}>
                  <th scope="row">{row.company}</th>
                  <td className={`tabular-nums ${age === "year-2" ? "bg-[#f6e8c9]" : ""}`}>{row.age2}</td>
                  <td className={`tabular-nums ${age === "year-8" ? "bg-[#f6e8c9]" : ""}`}>{row.age8}</td>
                </tr>
              ))}
            </tbody>
          </ScrollTable>
          <CitationLinks citations={nerdWalletAgeDirection.citations} />
        </article>

        <article className={panelClass}>
          <h4 className="text-xl text-[#143047]">Insurify, all-dog medians by age group</h4>
          <p className="mt-3 text-sm leading-7">{insurifyAllDogAges.note}</p>
          <ul className="mt-4 space-y-3">
            {insurifyAllDogAges.rows.map((row) => {
              const match = rowMatchesAge(row.ages, age);
              return (
                <li key={row.label} className={`rounded-xl border px-4 py-3 ${match ? "border-[#143047] bg-[#f6e8c9]" : "border-[#e4d3b0]"}`}>
                  <p className="font-semibold">{row.label}</p>
                  {match ? <MatchNote>Matches this age group. Not a Golden Retriever price.</MatchNote> : null}
                  <p className="mt-1 text-xl font-semibold tabular-nums">{row.figure}</p>
                </li>
              );
            })}
          </ul>
          <CitationLinks citations={insurifyAllDogAges.citations} />
        </article>
      </section>
    </section>
  );
}
