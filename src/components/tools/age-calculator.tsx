"use client";

import { useState } from "react";
import { inputClass, labelClass } from "@/components/ui";
import { humanAge } from "@/lib/tools/calculations";
import { panelClass } from "./tool-page";

export function AgeCalculator() {
  const [years, setYears] = useState("");
  const [months, setMonths] = useState("");
  const hasInput = years !== "" || months !== "";
  const y = Number(years), m = Number(months);
  const validParts = Number.isFinite(y) && Number.isInteger(y) && y >= 0 && Number.isFinite(m) && m >= 0 && m < 12;
  const dogAge = y + m / 12;
  // Compare input months so 1.2 / 12 rounding below 0.1 cannot reject the boundary.
  const inRange = hasInput && validParts && y * 12 + m >= 1.2;
  const result = inRange ? humanAge(dogAge) : null;

  return <section className={panelClass} aria-labelledby="age-input-heading">
    <h2 id="age-input-heading" className="text-2xl">How old is your dog?</h2>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <label className={labelClass}>Whole years
        <input className={inputClass} type="number" min="0" step="1" inputMode="numeric" value={years} onChange={(event) => setYears(event.target.value)} aria-describedby="age-range-help" />
      </label>
      <label className={labelClass}>Additional months
        <input className={inputClass} type="number" min="0" max="11.9" step="any" inputMode="decimal" value={months} onChange={(event) => setMonths(event.target.value)} aria-describedby="age-range-help" />
      </label>
    </div>
    <p id="age-range-help" className="mt-3 text-sm leading-7">The formula was fit on dogs roughly 0.1–16 years old. Use whole years and additional months from 0 to less than 12. Leave either box blank for zero.</p>
    <div className="mt-5 rounded-xl bg-[#143047] p-5 text-[#fcf7ee]" aria-live="polite" aria-atomic="true">
      {!hasInput ? <p>Enter years, months, or both to explore the equation.</p> :
        !validParts ? <p>Enter nonnegative whole years and months from 0 to less than 12.</p> :
        result === null ? <p>This dog is younger than 0.1 years (about 1.2 months). The formula was fit on dogs roughly 0.1–16 years old; an estimate is not shown below that range.</p> :
        <>
          <h3 className="text-xl">Equation output</h3>
          <p className="mt-2 text-3xl font-semibold">{result.toFixed(1)} <span className="text-base">human-equivalent years</span></p>
          <p className="mt-3 text-sm leading-7">For {dogAge.toFixed(2)} dog years: 16 × ln({dogAge.toFixed(2)}) + 31. The ×7 rule would give {(dogAge * 7).toFixed(1)}.</p>
          <p className="mt-2 text-sm leading-7"><strong>Not a Golden-specific age.</strong> This is a research comparison of methylation patterns, not a diagnosis, care schedule, or estimate of time left.</p>
          {dogAge > 16 ? <p className="mt-3 font-semibold">Outside the roughly 0.1–16-year study range. This number is an extrapolation, not a validated estimate.</p> : null}
          {result < 0 ? <p className="mt-3 font-semibold">The equation can return negative values at very young puppy ages. That is a limit of the fitted curve, not a meaningful literal human age.</p> : null}
        </>}
    </div>
    <p className="mt-4 text-sm text-[var(--gc-brown-soft)]">Inputs are not saved or sent by this calculator.</p>
  </section>;
}
