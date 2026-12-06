"use client";

import { useId } from "react";
import { fromKg } from "@/lib/tools/calculations";
import { dateNumber, daysBetween, displayDate } from "@/lib/tools/dates";
import { adultWeightBand, type GrowthData } from "@/lib/tools/growth";

export function GrowthChart({ data }: { data: GrowthData }) {
  const id = useId();
  const entries = [...data.entries].sort((a, b) => a.date.localeCompare(b.date));
  if (!entries.length) return <p className="rounded-xl border border-dashed border-[#bca77d] p-8 text-center text-sm leading-7">
    Add your first dated weight to draw the chart. No sample weights or estimated puppy curves are filled in.
  </p>;

  const left = 64, right = 624, top = 52, bottom = 290;
  const band = adultWeightBand(data.sex)?.map((weight) => fromKg(weight, data.unit));
  const months = data.birthDate && daysBetween(data.birthDate, entries.at(-1)!.date) >= 365.25;
  const xValue = (date: string) => data.birthDate
    ? daysBetween(data.birthDate, date) / (months ? 365.25 / 12 : 7)
    : dateNumber(date);
  const start = data.birthDate ? 0 : xValue(entries[0].date);
  const end = Math.max(xValue(entries.at(-1)!.date), start + (data.birthDate ? 1 : 7 * 86_400_000));
  const maxY = Math.max(...entries.map((entry) => fromKg(entry.weightKg, data.unit)), band?.[1] ?? 0, 1) * 1.18;
  const x = (value: number) => left + ((value - start) / (end - start)) * (right - left);
  const y = (value: number) => bottom - (value / maxY) * (bottom - top);
  const points = entries.map((entry) => `${x(xValue(entry.date))},${y(fromKg(entry.weightKg, data.unit))}`).join(" ");
  const xLabel = data.birthDate ? `Age (${months ? "months, approximate" : "weeks"})` : "Weigh-in date";

  return <figure>
    <figcaption className="mb-3 text-sm leading-6">
      {data.name ? `${data.name}’s weight record` : "Your dog’s weight record"}. Points are your entries; connecting lines only join observations.
      <span className="block text-[var(--gc-brown-soft)]">On a small screen, scroll the chart sideways or use the weight table below.</span>
    </figcaption>
    <div className="overflow-x-auto rounded-xl border border-[#e4d3b0] bg-white" tabIndex={0} role="region" aria-label="Weight chart, horizontally scrollable">
      <svg viewBox="0 0 660 350" className="min-w-[32rem] w-full" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
        <title id={`${id}-title`}>Recorded weight against {data.birthDate ? "age" : "date"}</title>
        <desc id={`${id}-desc`}>
          {entries.length} recorded weights in {data.unit}. {xLabel} is the horizontal axis; weight is the vertical axis.
          {band ? ` The shaded horizontal strip is the AKC ${data.sex} adult weight reference only, not a puppy target or growth curve.` : " No adult reference band is selected."}
          Exact records, notes, and editing controls are in the table immediately below.
        </desc>
        <text x={left} y="23" fontSize="13" fill="#3b2a1a">Weight ({data.unit})</text>
        {band ? <>
          <rect x={left} y={y(band[1])} width={right - left} height={y(band[0]) - y(band[1])} fill="#f3ddb0" />
          <line x1={left} x2={right} y1={y(band[0])} y2={y(band[0])} stroke="#9a6b22" strokeDasharray="4 3" />
          <line x1={left} x2={right} y1={y(band[1])} y2={y(band[1])} stroke="#9a6b22" strokeDasharray="4 3" />
          <text x={left + 6} y={y(band[1]) - 7} fontSize="12" fill="#674619">
            AKC adult reference only ({data.sex}), not a puppy target
          </text>
        </> : null}
        {[0, 1, 2, 3, 4].map((tick) => {
          const value = maxY * tick / 4;
          return <g key={tick}>
            <line x1={left} x2={right} y1={y(value)} y2={y(value)} stroke="#e4d3b0" />
            <text x={left - 10} y={y(value) + 4} textAnchor="end" fontSize="12" fill="#3b2a1a">{value.toFixed(1)}</text>
          </g>;
        })}
        <path d={`M${left} ${top}V${bottom}H${right}`} fill="none" stroke="#3b2a1a" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4].map((tick) => {
          const value = start + (end - start) * tick / 4;
          const label = data.birthDate ? value.toFixed(1) : new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "2-digit", timeZone: "UTC" }).format(value);
          return <g key={tick}>
            <line x1={x(value)} x2={x(value)} y1={bottom} y2={bottom + 5} stroke="#3b2a1a" />
            <text x={x(value)} y={bottom + 22} textAnchor={tick === 0 ? "start" : tick === 4 ? "end" : "middle"} fontSize="11" fill="#3b2a1a">{label}</text>
          </g>;
        })}
        <text x={(left + right) / 2} y="338" textAnchor="middle" fontSize="13" fill="#3b2a1a">{xLabel}</text>
        <polyline points={points} fill="none" stroke="#143047" strokeWidth="2.5" strokeLinejoin="round" />
        {entries.map((entry) => <circle key={entry.id} cx={x(xValue(entry.date))} cy={y(fromKg(entry.weightKg, data.unit))} r="4" fill="#143047" stroke="white" strokeWidth="1.5">
          <title>{displayDate(entry.date)}: {fromKg(entry.weightKg, data.unit).toFixed(2)} {data.unit}</title>
        </circle>)}
      </svg>
    </div>
  </figure>;
}
