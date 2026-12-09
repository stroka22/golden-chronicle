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
export function HollySprig({ className = "" }: { className?: string }) {
  const leaf = "M0 0 C8 -14 22 -14 30 -4 C36 -10 44 -10 52 0 C44 10 36 10 30 4 C22 14 8 14 0 0 Z";
  return (
    <svg viewBox="0 0 80 56" className={className} aria-hidden="true" focusable="false">
      <g transform="translate(40 30) rotate(-28)">
        <path d={leaf} fill={PINE} stroke="#3C6B52" strokeWidth="1.2" />
      </g>
      <g transform="translate(40 30) rotate(-152)">
        <path d={leaf} fill={PINE_LIGHT} stroke="#3C6B52" strokeWidth="1.2" />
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

/** A soft field of snow and twinkling stars. Fixed positions, so the page is stable and server-rendered. */
export function Snowfall({ className = "" }: { className?: string }) {
  const flakes = [
    [30, 28, 2], [88, 70, 1.6], [150, 20, 2.2], [210, 90, 1.4], [270, 40, 2], [330, 110, 1.8], [390, 30, 1.5],
    [450, 80, 2.2], [510, 22, 1.6], [570, 100, 2], [630, 50, 1.4], [690, 18, 2], [750, 86, 1.8], [810, 36, 1.5],
    [60, 120, 1.5], [180, 150, 2], [300, 160, 1.4], [420, 140, 2], [540, 170, 1.6], [660, 150, 1.8], [780, 160, 1.4],
  ] as const;
  const stars = [[120, 56, 7], [360, 66, 6], [600, 30, 8], [720, 120, 6]] as const;
  return (
    <svg
      viewBox="0 0 840 200"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {flakes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={SNOW} opacity={0.55 + (i % 3) * 0.12} />
      ))}
      {stars.map(([x, y, r], i) => (
        <g key={i} className="gc-twinkle" style={{ animationDelay: `${i * 0.9}s` }}>
          <Star x={x} y={y} r={r} fill={GOLD_SOFT} />
        </g>
      ))}
    </svg>
  );
}
