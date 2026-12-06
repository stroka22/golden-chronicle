"use client";

import { useState, type FormEvent } from "react";
import { buttonClass, dangerButtonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { BrowserDataNote } from "./browser-data-note";
import { GrowthChart } from "./growth-chart";
import { panelClass } from "./tool-page";
import { createBrowserStore, useBrowserStore } from "@/lib/tools/browser-store";
import { fromKg, kgToLb, toKg, type WeightUnit } from "@/lib/tools/calculations";
import { daysBetween, displayDate, isIsoDate, localToday } from "@/lib/tools/dates";
import { initialGrowthData, parseGrowthData, type GrowthData, type WeightLog } from "@/lib/tools/growth";
import { makeLocalId } from "@/lib/tools/validation";
import { toCsv } from "@/lib/tools/csv";

const growthStore = createBrowserStore("gc:growth:v1", initialGrowthData, parseGrowthData);

export function GrowthTracker() {
  const { value: data, ready, error: storageError, setValue, clear } = useBrowserStore(growthStore);
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [sort, setSort] = useState("date-desc");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const today = ready ? localToday() : undefined;

  function resetForm() {
    setDate(""); setWeight(""); setNote(""); setEditing(null); setError("");
  }

  function changeUnit(unit: WeightUnit) {
    const number = Number(weight);
    if (weight !== "" && Number.isFinite(number) && number > 0) setWeight(String(Number(fromKg(toKg(number, data.unit), unit).toFixed(6))));
    setValue((current) => ({ ...current, unit }));
  }

  function changeBirthDate(value: string) {
    if (value && (!isIsoDate(value) || value > localToday())) { setError("Enter a valid birth date that is not in the future."); return; }
    if (value && data.entries.some((entry) => entry.date < value)) { setError("A birth date cannot be after a recorded weigh-in. Edit those entries first."); return; }
    setError("");
    setValue((current) => ({ ...current, birthDate: value }));
  }

  function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const kg = toKg(Number(weight), data.unit);
    if (!isIsoDate(date) || date > localToday() || (data.birthDate && date < data.birthDate)) {
      setError("Choose a valid weigh-in date, on or after the birth date and not in the future."); return;
    }
    if (!weight.trim() || !Number.isFinite(kg) || kg <= 0 || kg > 120) {
      setError("Enter a weight above zero and no more than 120 kg (264.55 lb), this tracker’s input limit, not a healthy-weight range."); return;
    }
    if (note.length > 280) { setError("Keep the note to 280 characters."); return; }
    if (data.entries.some((entry) => entry.date === date && entry.id !== editing)) { setError("There is already a weight for that date. Edit that entry instead."); return; }
    if (editing && !data.entries.some((entry) => entry.id === editing)) { setError("That entry is no longer saved. Cancel editing and add a new entry."); return; }
    if (!editing && data.entries.length >= 1000) { setError("This tracker holds 1,000 entries. Export a copy before removing older entries."); return; }
    const entry: WeightLog = { id: editing ?? makeLocalId(), date, weightKg: kg, note: note.trim() };
    setValue((current) => ({ ...current, entries: editing ? current.entries.map((item) => item.id === editing ? entry : item) : [...current.entries, entry] }));
    setStatus(editing ? "Weight updated." : "Weight added.");
    resetForm();
  }

  function editEntry(entry: WeightLog) {
    setEditing(entry.id); setDate(entry.date); setWeight(String(Number(fromKg(entry.weightKg, data.unit).toFixed(6)))); setNote(entry.note); setError("");
    setStatus(`Editing the entry for ${displayDate(entry.date)}.`);
    document.getElementById("weigh-date")?.focus();
  }

  function deleteEntry(entry: WeightLog) {
    setValue((current) => ({ ...current, entries: current.entries.filter((item) => item.id !== entry.id) }));
    if (editing === entry.id) resetForm();
    setStatus(`Deleted the entry for ${displayDate(entry.date)}.`);
  }

  function exportCsv() {
    try {
      const csv = toCsv([
        ["dog_name", "birth_date", "sex", "weigh_date", "weight_kg", "weight_lb", "note"],
        ...[...data.entries].sort((a, b) => a.date.localeCompare(b.date)).map((entry) =>
          [data.name, data.birthDate, data.sex, entry.date, entry.weightKg.toFixed(4), kgToLb(entry.weightKg).toFixed(4), entry.note]),
      ]);
      const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }));
      const link = document.createElement("a");
      link.href = url; link.download = "golden-chronicle-weights.csv";
      document.body.append(link); link.click(); link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      setStatus("CSV export prepared. Check your browser’s downloads.");
    } catch {
      setError("The CSV could not be downloaded in this browser. You can still copy your entries from the table.");
    }
  }

  const entries = [...data.entries].sort((a, b) => {
    if (sort === "weight-asc") return a.weightKg - b.weightKg;
    if (sort === "weight-desc") return b.weightKg - a.weightKg;
    return sort === "date-asc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
  });

  return <div className="space-y-6">
    <BrowserDataNote ready={ready} error={storageError} onDelete={() => { clear(); resetForm(); setStatus("Weight entries and dog details have been reset."); }} />
    <section className={panelClass} aria-labelledby="dog-details">
      <h2 id="dog-details" className="text-2xl">Your dog’s notebook</h2>
      <fieldset disabled={!ready} className="mt-4 grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">Dog details and display preferences</legend>
        <label className={labelClass}>Dog’s name (optional)
          <input className={inputClass} value={data.name} maxLength={80} onChange={(event) => setValue((current) => ({ ...current, name: event.target.value }))} autoComplete="off" />
        </label>
        <label className={labelClass}>Birth date (optional)
          <input className={inputClass} type="date" max={today} value={data.birthDate} onChange={(event) => changeBirthDate(event.target.value)} aria-describedby="birth-help" />
          <span id="birth-help" className="font-normal">Leave blank to chart calendar dates instead of age.</span>
        </label>
        <label className={labelClass}>Adult reference (sex)
          <select className={inputClass} value={data.sex} onChange={(event) => setValue((current) => ({ ...current, sex: event.target.value as GrowthData["sex"] }))}>
            <option value="">Not set, no band</option><option value="male">Male</option><option value="female">Female</option>
          </select>
        </label>
        <label className={labelClass}>Weight unit
          <select className={inputClass} value={data.unit} onChange={(event) => changeUnit(event.target.value as WeightUnit)}>
            <option value="lb">Pounds (lb)</option><option value="kg">Kilograms (kg)</option>
          </select>
        </label>
      </fieldset>
      <p className="mt-4 text-sm leading-7">
        {data.sex ? `AKC lists adult weight of ${data.sex === "male" ? "65–75 lb for males" : "55–65 lb for females"}; individual healthy dogs vary; this is not a puppy growth curve.` :
          "Choose a sex to show the AKC adult weight reference, or leave it unset for no band. No puppy percentiles or expected growth curves are used."}
      </p>
    </section>

    <section className={panelClass} aria-labelledby="entry-heading">
      <h2 id="entry-heading" className="text-2xl">{editing ? "Edit a weigh-in" : "Add a weigh-in"}</h2>
      <form onSubmit={saveEntry} className="mt-4">
        <fieldset disabled={!ready} className="grid gap-4 sm:grid-cols-2">
          <legend className="sr-only">Dated weight entry</legend>
          <label className={labelClass}>Weigh-in date
            <input id="weigh-date" className={inputClass} type="date" required min={data.birthDate || undefined} max={today} value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label className={labelClass}>Weight ({data.unit})
            <input className={inputClass} type="number" inputMode="decimal" step="any" min="0.001" required value={weight} onChange={(event) => setWeight(event.target.value)} />
          </label>
          <label className={`${labelClass} sm:col-span-2`}>Note (optional, 280 characters)
            <textarea className={inputClass} rows={2} maxLength={280} value={note} onChange={(event) => setNote(event.target.value)} />
          </label>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button type="submit" className={buttonClass}>{editing ? "Save changes" : "Add weight"}</button>
            {editing ? <button type="button" className={quietButtonClass} onClick={resetForm}>Cancel editing</button> : null}
          </div>
        </fieldset>
      </form>
      <p role="alert" className="mt-3 text-sm font-semibold text-[#7a3030]">{error}</p>
      <p role="status" className="mt-2 text-sm">{status}</p>
    </section>

    <section className={`${panelClass} space-y-5`} aria-labelledby="weight-record">
      <h2 id="weight-record" className="text-2xl">The weight record</h2>
      <GrowthChart data={data} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <label className={labelClass}>Sort weight table
          <select className={inputClass} value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="date-desc">Date: newest first</option><option value="date-asc">Date: oldest first</option>
            <option value="weight-asc">Weight: lowest first</option><option value="weight-desc">Weight: highest first</option>
          </select>
        </label>
        <button type="button" className={quietButtonClass} onClick={exportCsv} disabled={!ready || !entries.length}>Export CSV</button>
      </div>
      <div className="overflow-x-auto" role="region" tabIndex={0} aria-label="Weight data table, horizontally scrollable">
        <table className="tool-table">
          <caption>Chart data alternative · {entries.length} {entries.length === 1 ? "entry" : "entries"}</caption>
          <thead><tr><th scope="col">Date</th>{data.birthDate ? <th scope="col">Age (weeks)</th> : null}<th scope="col">Weight ({data.unit})</th><th scope="col">Note</th><th scope="col">Actions</th></tr></thead>
          <tbody>{entries.length ? entries.map((entry) => <tr key={entry.id}>
            <th scope="row" className="whitespace-nowrap font-normal">{displayDate(entry.date)}</th>
            {data.birthDate ? <td>{(daysBetween(data.birthDate, entry.date) / 7).toFixed(1)}</td> : null}
            <td>{fromKg(entry.weightKg, data.unit).toFixed(2)}</td>
            <td className="min-w-36 whitespace-pre-wrap break-words">{entry.note || "—"}</td>
            <td><div className="flex gap-2">
              <button type="button" className={quietButtonClass} aria-label={`Edit weight for ${displayDate(entry.date)}`} onClick={() => editEntry(entry)}>Edit</button>
              <button type="button" className={dangerButtonClass} aria-label={`Delete weight for ${displayDate(entry.date)}`} onClick={() => deleteEntry(entry)}>Delete</button>
            </div></td>
          </tr>) : <tr><td colSpan={data.birthDate ? 5 : 4}>No weights saved yet.</td></tr>}</tbody>
        </table>
      </div>
    </section>
  </div>;
}
