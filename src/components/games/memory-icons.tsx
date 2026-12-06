import type { ReactNode } from "react";

/**
 * Hand-drawn flat icon faces for memory match, in the site palette.
 * These are the only card visuals: there are no dog photos in the repo, and
 * we do not use stock or generated images.
 */
export type MemoryFaceView = { id: string; name: string; node: ReactNode };

function face(id: string, name: string, glyph: ReactNode): MemoryFaceView {
  return {
    id,
    name,
    node: (
      <span className="flex h-full w-full flex-col items-center justify-center gap-1 p-1.5 text-center">
        {glyph}
        <span className="text-[11px] leading-3 font-semibold text-[#3b2a1a]">{name}</span>
      </span>
    ),
  };
}

export const iconFaces: readonly MemoryFaceView[] = [
  face("paw-print", "Paw print", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <g fill="#143047">
        <path d="M24 25c6.5 0 10.5 4.2 10.5 9.4 0 4.2-4.5 6.6-10.5 6.6s-10.5-2.4-10.5-6.6C13.5 29.2 17.5 25 24 25Z" />
        <ellipse cx="11.5" cy="19" rx="4" ry="5" />
        <ellipse cx="19.5" cy="12" rx="4" ry="5.5" />
        <ellipse cx="28.5" cy="12" rx="4" ry="5.5" />
        <ellipse cx="36.5" cy="19" rx="4" ry="5" />
      </g>
    </svg>
  )),
  face("bone", "Bone", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <g fill="#6a4b2a">
        <circle cx="12" cy="16" r="5.5" />
        <circle cx="12" cy="32" r="5.5" />
        <circle cx="36" cy="16" r="5.5" />
        <circle cx="36" cy="32" r="5.5" />
        <rect x="10" y="19" width="28" height="10" rx="5" />
      </g>
    </svg>
  )),
  face("tennis-ball", "Tennis ball", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <circle cx="24" cy="24" r="16" fill="#d9a441" stroke="#b8842e" strokeWidth="2" />
      <path d="M12.5 12c8 6.5 8 17.5 0 24" fill="none" stroke="#fcf7ee" strokeWidth="3" strokeLinecap="round" />
      <path d="M35.5 12c-8 6.5-8 17.5 0 24" fill="none" stroke="#fcf7ee" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )),
  face("food-bowl", "Food bowl", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <ellipse cx="24" cy="19" rx="14" ry="4.5" fill="#d9a441" />
      <circle cx="19" cy="18" r="1.6" fill="#b8842e" />
      <circle cx="25" cy="19.5" r="1.6" fill="#b8842e" />
      <circle cx="30" cy="18" r="1.6" fill="#b8842e" />
      <path d="M8 21h32c-1 10-7.5 15-16 15S9 31 8 21Z" fill="#143047" />
    </svg>
  )),
  face("leash", "Leash", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <circle cx="13" cy="10" r="4.5" fill="none" stroke="#143047" strokeWidth="3.5" />
      <path d="M13 15c0 10 9 15 17 19 5.5 2.7 7 7 5 11" fill="none" stroke="#143047" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M33 44a4 4 0 1 0 4-7" fill="none" stroke="#143047" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )),
  face("collar-tag", "Collar tag", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <circle cx="24" cy="12" r="5" fill="none" stroke="#143047" strokeWidth="3" />
      <circle cx="24" cy="29" r="12" fill="#f0c977" stroke="#b8842e" strokeWidth="2" />
      <circle cx="24" cy="22" r="2.5" fill="#3b2a1a" />
    </svg>
  )),
  face("dog-house", "Dog house", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <path d="M24 7 5 24h38L24 7Z" fill="#b8842e" />
      <rect x="10" y="24" width="28" height="16" fill="#6a4b2a" />
      <path d="M19 40v-7.5a5 5 0 0 1 10 0V40Z" fill="#fcf7ee" />
    </svg>
  )),
  face("water-drop", "Water drop", (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <path d="M24 6c8.5 10.5 13 16.5 13 23a13 13 0 0 1-26 0C11 22.5 15.5 16.5 24 6Z" fill="#143047" />
      <circle cx="19" cy="31" r="3" fill="#f0c977" />
    </svg>
  )),
];

/** Muted glyph shown on the face-down side of every card. */
export const cardBackGlyph = (
  <svg viewBox="0 0 48 48" width="30" height="30" aria-hidden="true">
    <g fill="#d9a441">
      <path d="M24 25c6.5 0 10.5 4.2 10.5 9.4 0 4.2-4.5 6.6-10.5 6.6s-10.5-2.4-10.5-6.6C13.5 29.2 17.5 25 24 25Z" />
      <ellipse cx="11.5" cy="19" rx="4" ry="5" />
      <ellipse cx="19.5" cy="12" rx="4" ry="5.5" />
      <ellipse cx="28.5" cy="12" rx="4" ry="5.5" />
      <ellipse cx="36.5" cy="19" rx="4" ry="5" />
    </g>
  </svg>
);
