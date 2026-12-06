"use client";

import { useId } from "react";
import { humanAge } from "@/lib/tools/calculations";

export function AgeChart() {
  const id = useId();
  const x = (years: number) => 58 + years / 16 * 554;
  const y = (years: number) => 265 - (years + 10) / 130 * 225;
  const points = Array.from({ length: 160 }, (_, index) => {
    const age = (index + 1) / 10;
    return `${x(age)},${y(humanAge(age))}`;
  }).join(" ");
  return <figure className="mt-5">
    <figcaption className="text-sm leading-7">Computed comparison over 0–16 dog years. The logarithmic equation starts at 0.1 years; it is undefined at zero.</figcaption>
    <div className="mt-3 overflow-x-auto rounded-xl border border-[#e4d3b0] bg-white" role="region" aria-label="Age comparison chart, horizontally scrollable" tabIndex={0}>
      <svg viewBox="0 0 640 330" className="min-w-[30rem] w-full" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
        <title id={`${id}-title`}>Multiply-by-seven compared with the Wang aging equation</title>
        <desc id={`${id}-desc`}>The horizontal axis is dog age from zero to sixteen years. The vertical axis is human-equivalent years. A dashed straight line is dog age times seven; a solid curved line is sixteen times the natural logarithm of dog age plus thirty-one. The fitted equation can produce negative values near its youngest ages and is not a literal developmental-age scale.</desc>
        <text x="58" y="21" fontSize="13" fill="#3b2a1a">Human-equivalent years</text>
        {[-10, 0, 20, 40, 60, 80, 100, 120].map((tick) => <g key={tick}>
          <line x1="58" x2="612" y1={y(tick)} y2={y(tick)} stroke="#e4d3b0" />
          <text x="48" y={y(tick) + 4} textAnchor="end" fontSize="12" fill="#3b2a1a">{tick}</text>
        </g>)}
        <path d="M58 40V265H612" stroke="#3b2a1a" fill="none" strokeWidth="1.5" />
        {[0, 4, 8, 12, 16].map((tick) => <g key={tick}>
          <line x1={x(tick)} x2={x(tick)} y1="265" y2="271" stroke="#3b2a1a" />
          <text x={x(tick)} y="288" textAnchor="middle" fontSize="12" fill="#3b2a1a">{tick}</text>
        </g>)}
        <text x="335" y="316" textAnchor="middle" fontSize="13" fill="#3b2a1a">Dog age (years)</text>
        <path d={`M${x(0)} ${y(0)}L${x(16)} ${y(112)}`} stroke="#143047" strokeWidth="2.5" strokeDasharray="7 5" fill="none" />
        <polyline points={points} fill="none" stroke="#946018" strokeWidth="3" />
      </svg>
    </div>
    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Chart legend">
      <li><span aria-hidden="true" className="mr-2 inline-block w-6 border-t-[3px] border-[#946018] align-middle" />Solid curve: published equation</li>
      <li><span aria-hidden="true" className="mr-2 inline-block w-6 border-t-[3px] border-dashed border-[#143047] align-middle" />Dashed line: ×7 rule of thumb</li>
    </ul>
  </figure>;
}
