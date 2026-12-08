import { rescuesPath, type CoverageLevel } from "@/content/rescues";
import type { StateCode } from "@/content/us-states";
import { dcMarker, usMapViewBox, usStateShapes } from "@/components/us-state-shapes";

const fill: Record<CoverageLevel, string> = {
  based: "#d9a441",
  served: "#f6e7c1",
  none: "#e6e2da",
};

const coverageText: Record<CoverageLevel, string> = {
  based: "A rescue is based here",
  served: "Served from another state",
  none: "None listed",
};

const legend = [
  { level: "based" as const, label: "Rescue based here" },
  { level: "served" as const, label: "Served from another state" },
  { level: "none" as const, label: "None listed" },
];

export function UsRescueMap({
  coverage,
  selected,
}: {
  coverage: Record<StateCode, CoverageLevel>;
  selected: string | null;
}) {
  return (
    <figure className="mt-5">
      <figcaption className="sr-only">United States map shaded by Golden rescue coverage. Navy marks the selected state.</figcaption>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--gc-brown-deep)]" aria-label="Map legend">
        {legend.map((item) => (
          <li key={item.level} className="flex items-center gap-2">
            <span className="inline-block h-3 w-6 rounded-sm border border-white" style={{ background: fill[item.level] }} aria-hidden="true" />
            {item.label}
          </li>
        ))}
      </ul>
      <div className="mt-2 overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-2 sm:p-3">
        <svg
          viewBox={usMapViewBox}
          role="img"
          aria-labelledby="us-map-title"
          className="us-rescue-map h-40 w-full sm:h-auto"
          preserveAspectRatio="xMidYMid meet"
        >
          <title id="us-map-title">United States map shaded by Golden rescue coverage</title>
          {usStateShapes.map((shape) => {
            const code = shape.code as StateCode;
            const level = coverage[code] ?? "none";
            const isSelected = selected === code;
            const label = `${shape.name}. ${coverageText[level]}.${isSelected ? " Selected." : ""}`;
            const href = `${rescuesPath}?state=${code.toLowerCase()}#rescue-results`;
            return (
              <a key={code} href={href} aria-label={label} aria-current={isSelected ? "true" : undefined}>
                <path d={shape.d} data-coverage={level}>
                  <title>{label}</title>
                </path>
                {code === "DC" ? <circle cx={dcMarker.cx} cy={dcMarker.cy} r={9} data-coverage={level} /> : null}
              </a>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
        Tap a state, or use the list. Canadian provinces are in the list.
      </p>
    </figure>
  );
}
