import { rescuesPath, type CoverageLevel } from "@/content/rescues";
import type { StateCode } from "@/content/us-states";
import { dcMarker, usMapViewBox, usStateShapes } from "@/components/us-state-shapes";

const fill: Record<CoverageLevel, string> = {
  based: "#143047",
  served: "#d9a441",
  none: "#f4ead6",
};

const coverageText: Record<CoverageLevel, string> = {
  based: "A rescue is based here",
  served: "Served by a rescue based in another state",
  none: "No rescue in this directory is based here or says it serves here",
};

export function UsRescueMap({
  coverage,
  selected,
}: {
  coverage: Record<StateCode, CoverageLevel>;
  selected: string | null;
}) {
  return (
    <figure className="mt-6">
      <figcaption className="text-sm font-semibold text-[var(--gc-brown-deep)]">United States coverage</figcaption>
      <div className="mt-2 overflow-x-auto rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-2 sm:p-3">
        <svg viewBox={usMapViewBox} role="img" aria-labelledby="us-map-title" className="us-rescue-map h-auto w-full min-w-[20rem]">
          <title id="us-map-title">United States map shaded by Golden rescue coverage</title>
          {usStateShapes.map((shape) => {
            const code = shape.code as StateCode;
            const level = coverage[code] ?? "none";
            const isSelected = selected === code;
            const label = `${shape.name}. ${coverageText[level]}.${isSelected ? " Selected." : ""}`;
            const href = `${rescuesPath}?state=${code.toLowerCase()}#rescue-results`;
            return (
              <a key={code} href={href} aria-label={label} aria-current={isSelected ? "true" : undefined}>
                <path d={shape.d} fill={fill[level]} stroke={isSelected ? "#3b2a1a" : "#fcf7ee"} strokeWidth={isSelected ? 2.4 : 0.8}>
                  <title>{label}</title>
                </path>
                {code === "DC" ? (
                  <circle
                    cx={dcMarker.cx}
                    cy={dcMarker.cy}
                    r={9}
                    fill={fill[level]}
                    stroke={isSelected ? "#3b2a1a" : "#fcf7ee"}
                    strokeWidth={isSelected ? 2 : 1}
                  />
                ) : null}
              </a>
            );
          })}
        </svg>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--gc-brown-deep)]" aria-label="Map legend">
        <li className="flex items-center gap-2">
          <span className="inline-block h-3 w-6 rounded-sm" style={{ background: fill.based }} aria-hidden="true" />
          Based here
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-3 w-6 rounded-sm" style={{ background: fill.served }} aria-hidden="true" />
          Served only
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-3 w-6 rounded-sm border border-[var(--gc-line)]" style={{ background: fill.none }} aria-hidden="true" />
          Not in this directory
        </li>
      </ul>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
        Click or tap a state, or use the list above. The list is the clearer control on a phone. Canadian provinces are in the list, not on this map.
      </p>
    </figure>
  );
}
