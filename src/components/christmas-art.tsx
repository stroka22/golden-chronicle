/**
 * Inline SVG decorations for the Christmas gift page. Decorative only, so every
 * graphic is hidden from assistive technology. Colours stay in the site's
 * heritage palette: pine, holly red, gold, and snow-cream.
 */

const PINE = "#1B3B2B";
const PINE_LIGHT = "#2F5A43";
const HOLLY = "#7A1F2B";
const GOLD = "#D9A441";
const GOLD_SOFT = "#F0C977";
const SNOW = "#FCF7EE";

export const christmasColors = { pine: PINE, holly: HOLLY, gold: GOLD, goldSoft: GOLD_SOFT, snow: SNOW } as const;

function Star({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const pts = Array.from({ length: 8 }, (_, i) => {
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.28;
    return `${(x + Math.cos(angle) * radius).toFixed(2)},${(y + Math.sin(angle) * radius).toFixed(2)}`;
  }).join(" ");
  return <polygon points={pts} fill={fill} />;
}

/** A spray of evergreen needles with a few holly berries. Drawn pointing right; mirror it for the other side. */
export function PineBough({ className = "" }: { className?: string }) {
  const needles = [
    [10, 40, 38, 16],
    [10, 40, 38, 64],
    [34, 40, 66, 12],
    [34, 40, 66, 68],
    [58, 40, 94, 10],
    [58, 40, 94, 70],
    [82, 40, 122, 14],
    [82, 40, 122, 66],
    [106, 40, 146, 22],
    [106, 40, 146, 58],
  ];
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden="true" focusable="false">
      <path d="M2 40 H150" stroke={PINE_LIGHT} strokeWidth="3" strokeLinecap="round" />
      {needles.map(([x1, y1, x2, y2], i) => (
        <path
          key={i}
          d={`M${x1} ${y1} L${x2} ${y2}`}
          stroke={i % 2 ? PINE_LIGHT : "#3C6B52"}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <circle cx="52" cy="40" r="5" fill={HOLLY} />
      <circle cx="62" cy="46" r="5" fill="#9A2C3A" />
      <circle cx="58" cy="35" r="4.5" fill={HOLLY} />
      <circle cx="56.5" cy="33.5" r="1.2" fill={GOLD_SOFT} opacity="0.8" />
    </svg>
  );
}

/** Two holly leaves and three berries. */
export function HollySprig({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const leaf = "M0 0 C8 -14 22 -14 30 -4 C36 -10 44 -10 52 0 C44 10 36 10 30 4 C22 14 8 14 0 0 Z";
  return (
    <svg viewBox="0 0 80 56" className={className} aria-hidden="true" focusable="false">
      <g transform="translate(40 30) rotate(-28)">
        <path d={leaf} fill={onDark ? "#4E8A66" : PINE} stroke={onDark ? GOLD_SOFT : "#3C6B52"} strokeWidth="1.2" />
      </g>
      <g transform="translate(40 30) rotate(-152)">
        <path d={leaf} fill={onDark ? "#3C7A57" : PINE_LIGHT} stroke={onDark ? GOLD_SOFT : "#3C6B52"} strokeWidth="1.2" />
      </g>
      <circle cx="38" cy="32" r="7" fill={HOLLY} />
      <circle cx="49" cy="36" r="6.5" fill="#9A2C3A" />
      <circle cx="43" cy="23" r="6" fill={HOLLY} />
      <circle cx="36" cy="29.5" r="1.8" fill={GOLD_SOFT} opacity="0.85" />
    </svg>
  );
}

/** A thin gold rule with a star in the middle. */
export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 24" className={className} aria-hidden="true" focusable="false">
      <path d="M4 12 H100" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M140 12 H236" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
      <Star x={120} y={12} r={11} fill={GOLD} />
      <circle cx="108" cy="12" r="2" fill={GOLD_SOFT} />
      <circle cx="132" cy="12" r="2" fill={GOLD_SOFT} />
    </svg>
  );
}

/** One hanging ornament, used in a row. */
export function Ornament({ className = "", fill = HOLLY }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 40 64" className={className} aria-hidden="true" focusable="false">
      <path d="M20 0 V16" stroke={GOLD} strokeWidth="1.5" />
      <rect x="15" y="14" width="10" height="6" rx="1.5" fill={GOLD} />
      <circle cx="20" cy="40" r="18" fill={fill} />
      <path d="M6 40 C14 34 26 34 34 40" stroke={GOLD_SOFT} strokeWidth="1.6" fill="none" opacity="0.9" />
      <ellipse cx="13" cy="33" rx="3.5" ry="6" fill={SNOW} opacity="0.28" transform="rotate(25 13 33)" />
    </svg>
  );
}

/**
 * A soft field of snow and a few twinkling stars. Tiled at a fixed size so the
 * flakes stay small on any banner shape.
 */
export function Snowfall({ className = "" }: { className?: string }) {
  const flakes = [
    [18, 22, 1.6], [74, 64, 1.1], [126, 12, 1.8], [170, 96, 1.2], [44, 120, 1.3], [104, 148, 1.7], [162, 168, 1.1],
    [20, 176, 1.4], [138, 52, 1.0],
  ] as const;
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gc-snow" width="190" height="190" patternUnits="userSpaceOnUse">
          {flakes.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={SNOW} opacity={0.3 + (i % 3) * 0.12} />
          ))}
        </pattern>
        <pattern id="gc-stars" width="260" height="230" patternUnits="userSpaceOnUse">
          <g className="gc-twinkle">
            <Star x={60} y={40} r={6} fill={GOLD_SOFT} />
          </g>
          <g className="gc-twinkle" style={{ animationDelay: "1.6s" }}>
            <Star x={196} y={150} r={5} fill={GOLD_SOFT} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gc-snow)" />
      <rect width="100%" height="100%" fill="url(#gc-stars)" opacity="0.6" />
    </svg>
  );
}
