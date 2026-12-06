"use client";

import { useState, type FormEvent } from "react";
import { buttonClass, dangerButtonClass, inputClass, labelClass } from "@/components/ui";
import { BrowserDataNote } from "./browser-data-note";
import { panelClass } from "./tool-page";
import { costItems } from "@/data/cost-items";
import { createBrowserStore, useBrowserStore } from "@/lib/tools/browser-store";
import { amountInCents, annualCostInCents, costTotals, currencies, initialCostPlan, parseCostPlan, type CostLine, type Currency } from "@/lib/tools/costs";
import { makeLocalId } from "@/lib/tools/validation";

const costStore = createBrowserStore("gc:costplanner:v1", initialCostPlan, parseCostPlan);

export function CostPlanner() {
  const { value: plan, ready, error, setValue, clear } = useBrowserStore(costStore);
  const [customName, setCustomName] = useState("");
  const [status, setStatus] = useState("");
  const [formError, setFormError] = useState("");
  const totals = costTotals(plan.lines);
  const money = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: plan.currency, currencyDisplay: "code" }).format(cents / 100);
  const entered = plan.lines.filter((line) => amountInCents(line.amount) !== null).length;
  const invalid = plan.lines.filter((line) => line.amount.trim() !== "" && amountInCents(line.amount) === null).length;

  function updateLine(id: string, patch: Partial<CostLine>) {
    setValue((current) => ({ ...current, lines: current.lines.map((line) => line.id === id ? { ...line, ...patch } : line) }));
  }

  function addLine(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const label = customName.trim();
    if (!label || label.length > 80) { setFormError("Give your custom line a name, up to 80 characters."); return; }
    if (plan.lines.length >= 50) { setFormError("This planner holds up to 50 lines. Remove a custom line before adding another."); return; }
    const id = makeLocalId();
    setValue((current) => ({ ...current, lines: [...current.lines, { id, label, amount: "", cadence: "once", custom: true }] }));
    setCustomName(""); setFormError(""); setStatus(`Added ${label}. Its amount is blank.`);
    requestAnimationFrame(() => document.getElementById(`cost-${id}`)?.focus());
  }

  return <div className="space-y-6">
    <BrowserDataNote ready={ready} error={error} onDelete={() => { clear(); setCustomName(""); setFormError(""); setStatus("The planner has been reset to blank amounts."); }} />
    <section className={panelClass} aria-labelledby="cost-total">
      <h2 id="cost-total" className="text-2xl">Your first-year plan</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-3">
        <div className="rounded-xl bg-[#143047] p-5 text-[#fcf7ee] sm:col-span-2" aria-live="polite" aria-atomic="true">
          <p className="text-sm">Entered first-year total</p>
          <p className="mt-2 text-3xl font-semibold break-words">{money(totals.annualCents)}</p>
          <p className="mt-3 text-sm leading-7">{money(totals.monthlyAverageCents)} monthly average (total ÷ 12).</p>
          <p className="mt-1 text-sm leading-7">{entered} of {plan.lines.length} amounts entered. {invalid ? `${invalid} invalid ${invalid === 1 ? "amount is" : "amounts are"} excluded.` : "Blank lines are unbudgeted, not free."}</p>
        </div>
        <label className={labelClass}>Currency label
          <select className={inputClass} disabled={!ready} value={plan.currency} onChange={(event) => setValue((current) => ({ ...current, currency: event.target.value as Currency }))}>
            {currencies.map((currency) => <option key={currency}>{currency}</option>)}
          </select>
          <span className="font-normal leading-6">Changes the label only. No exchange-rate conversion.</span>
        </label>
      </div>
      <p className="mt-4 text-sm leading-7">One-time amounts count once; monthly amounts count for 12 months. A monthly average is not a payment schedule. For a service you will not use all year, enter its expected first-year sum as one-time.</p>
    </section>

    <section className={panelClass} aria-labelledby="cost-lines">
      <h2 id="cost-lines" className="text-2xl">Put your quotes on paper</h2>
      <p className="mt-3 text-sm leading-7">All amounts start blank. You can rename lines, change their frequency, and add your own. Use nonnegative amounts with at most two decimal places, up to the tool’s per-line input limit of one billion currency units.</p>
      <fieldset disabled={!ready} className="mt-5 space-y-5">
        <legend className="sr-only">Budget line items</legend>
        {plan.lines.map((line, index) => {
          const invalidAmount = line.amount.trim() !== "" && amountInCents(line.amount) === null;
          const description = costItems.find((item) => item.id === line.id)?.description ?? "An expense you want to include in your own first-year plan.";
          return <div key={line.id} className="rounded-xl border border-[#e4d3b0] bg-[#fcf7ee] p-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className={`${labelClass} min-w-0`}>Item {index + 1} name
                <input className={inputClass} value={line.label} maxLength={80} onChange={(event) => updateLine(line.id, { label: event.target.value })} aria-describedby={`cost-help-${line.id}`} />
              </label>
              <label className={`${labelClass} min-w-0`}>Amount ({plan.currency})
                <input id={`cost-${line.id}`} className={inputClass} type="number" inputMode="decimal" min="0" max="1000000000" step="0.01" value={line.amount} aria-label={`Amount for ${line.label || `item ${index + 1}`} (${plan.currency})`} aria-invalid={invalidAmount} aria-describedby={invalidAmount ? `cost-error-${line.id}` : undefined} onChange={(event) => updateLine(line.id, { amount: event.target.value })} />
              </label>
              <label className={`${labelClass} min-w-0`}>Frequency
                <select className={inputClass} value={line.cadence} aria-label={`Frequency for ${line.label || `item ${index + 1}`}`} onChange={(event) => updateLine(line.id, { cadence: event.target.value as CostLine["cadence"] })}>
                  <option value="once">One-time / first-year sum</option><option value="monthly">Monthly</option>
                </select>
              </label>
            </div>
            <p id={`cost-help-${line.id}`} className="mt-3 text-sm leading-7 text-[var(--gc-brown-soft)]">{description}</p>
            {!line.label.trim() ? <p className="mt-2 text-sm text-[#7a3030]">Add a name so you can identify this line.</p> : null}
            {invalidAmount ? <p id={`cost-error-${line.id}`} role="alert" className="mt-2 text-sm font-semibold text-[#7a3030]">Use a nonnegative amount with at most two decimal places within the input limit. This line is excluded until corrected.</p> : null}
            {line.custom ? <button type="button" className={`${dangerButtonClass} mt-3`} aria-label={`Remove ${line.label || "custom line"}`} onClick={() => {
              setValue((current) => ({ ...current, lines: current.lines.filter((item) => item.id !== line.id) }));
              setStatus(`Removed ${line.label || "custom line"}.`);
            }}>Remove custom line</button> : null}
          </div>;
        })}
      </fieldset>
      <form className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-end" onSubmit={addLine}>
        <label className={`${labelClass} w-full sm:max-w-sm`}>New custom line
          <input className={inputClass} value={customName} maxLength={80} required disabled={!ready} onChange={(event) => setCustomName(event.target.value)} />
        </label>
        <button type="submit" className={buttonClass} disabled={!ready}>Add line</button>
      </form>
      <p role="alert" className="mt-3 text-sm text-[#7a3030]">{formError}</p>
      <p role="status" className="mt-2 text-sm">{status}</p>
    </section>

    <section className={panelClass} aria-labelledby="cost-breakdown">
      <h2 id="cost-breakdown" className="text-2xl">First-year breakdown</h2>
      <p className="mt-3 text-sm leading-7">Each bar is that line’s share of the entered first-year total. No bar is drawn for a blank or invalid amount. This plan is only as complete as the quotes you enter.</p>
      <div className="mt-4 overflow-x-auto" role="region" aria-label="First-year cost breakdown table" tabIndex={0}>
        <table className="tool-table"><caption>Entered costs, annualized</caption>
          <thead><tr><th scope="col">Item</th><th scope="col">Frequency</th><th scope="col">First-year amount</th><th scope="col">Relative share</th></tr></thead>
          <tbody>{plan.lines.map((line) => {
            const annual = annualCostInCents(line);
            return <tr key={line.id}>
              <th scope="row" className="font-normal">{line.label || "Unnamed item"}</th>
              <td>{line.cadence === "monthly" ? "Monthly × 12" : "Once"}</td>
              <td className="whitespace-nowrap">{annual === null ? line.amount.trim() ? "Invalid amount" : "Not entered" : money(annual)}</td>
              <td className="min-w-28">{annual !== null ? <><div className="h-3 overflow-hidden rounded-full bg-[#e8ddc8]" aria-hidden="true"><div className="h-full rounded-full bg-[#143047]" style={{ width: `${totals.annualCents > 0 ? annual / totals.annualCents * 100 : 0}%` }} /></div><span className="text-xs">{totals.annualCents > 0 ? (annual / totals.annualCents * 100).toFixed(1) : "0.0"}% of entered total</span></> : "—"}</td>
            </tr>;
          })}</tbody>
          <tfoot><tr><th scope="row" colSpan={2}>Entered first-year total</th><td colSpan={2}>{money(totals.annualCents)}</td></tr></tfoot>
        </table>
      </div>
    </section>
  </div>;
}
