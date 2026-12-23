/** Pure helpers for the sideways-scrolling section chips (arrows and fade edges). */

export type ScrollEdges = { left: boolean; right: boolean; overflow: boolean };

/** Slack in px so sub-pixel rounding never leaves a fade or arrow showing at an end. */
const slack = 2;

/** Which directions still have chips out of view. */
export function scrollEdges(scrollLeft: number, clientWidth: number, scrollWidth: number): ScrollEdges {
  const max = scrollWidth - clientWidth;
  if (max <= slack) return { left: false, right: false, overflow: false };
  return { left: scrollLeft > slack, right: scrollLeft < max - slack, overflow: true };
}

/** Target scroll position after pressing an arrow: about 80% of the visible row, clamped to the ends. */
export function scrollTarget(scrollLeft: number, clientWidth: number, scrollWidth: number, direction: -1 | 1) {
  const max = Math.max(0, scrollWidth - clientWidth);
  const step = Math.max(120, Math.round(clientWidth * 0.8));
  return Math.min(max, Math.max(0, scrollLeft + direction * step));
}
