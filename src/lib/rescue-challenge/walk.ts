import type { Meters, WalkResult } from "./types";

export const WALK_SECONDS = 18;
export const WALK_LANES = 3;

export const WALK_KINDS = ["ball", "treat", "chocolate", "salt", "grapes", "squirrel"] as const;
export type WalkKind = (typeof WALK_KINDS)[number];

export function isWalkHazard(kind: WalkKind): boolean {
  return kind !== "ball" && kind !== "treat";
}

export function clampLane(lane: number): number {
  if (!Number.isFinite(lane)) return 1;
  return Math.min(WALK_LANES - 1, Math.max(0, Math.round(lane)));
}

export function shiftLane(lane: number, direction: -1 | 1): number {
  return clampLane(lane + direction);
}

/** Lane from a tap or swipe on a canvas of the given width. */
export function laneFromX(x: number, width: number): number {
  if (width <= 0) return 1;
  const ratio = Math.min(0.999, Math.max(0, x / width));
  return clampLane(Math.floor(ratio * WALK_LANES));
}

export function emptyWalkResult(): WalkResult {
  return { collected: 0, hits: 0, skipped: false };
}

export function skippedWalkResult(): WalkResult {
  return { collected: 0, hits: 0, skipped: true };
}

export function applyWalkPickup(result: WalkResult, kind: WalkKind): WalkResult {
  if (result.skipped) return result;
  if (isWalkHazard(kind)) return { ...result, hits: result.hits + 1 };
  return { ...result, collected: result.collected + 1 };
}

/**
 * Walk scoring for Trust and Comfort.
 * Skipping is allowed and is not punished: story-only players get a small, steady gain.
 */
export function walkMeterDelta(result: WalkResult): Meters {
  if (result.skipped) return { trust: 3, comfort: 4 };
  const collectTrust = Math.min(10, result.collected * 2);
  const collectComfort = Math.min(8, result.collected);
  const cleanBonus = result.hits === 0 ? 3 : 0;
  return {
    trust: collectTrust - result.hits,
    comfort: collectComfort - result.hits * 3 + cleanBonus,
  };
}

export function walkSummary(result: WalkResult): string {
  if (result.skipped) return "You stayed with the story choices and skipped the park-path round.";
  if (result.hits === 0 && result.collected > 0) {
    return `A clean walk: ${result.collected} tennis ${result.collected === 1 ? "ball" : "balls"} and treats, and every hazard left on the path.`;
  }
  if (result.collected === 0 && result.hits === 0) {
    return "A quiet walk. Nothing collected, and nothing dangerous picked up either.";
  }
  return `You collected ${result.collected} and bumped ${result.hits} ${result.hits === 1 ? "hazard" : "hazards"} on the path.`;
}

/** Deterministic spawn list so tests can reason about the round without a canvas. */
export function walkSpawnPlan(seed = 7): { at: number; lane: number; kind: WalkKind }[] {
  const kinds: WalkKind[] = ["ball", "chocolate", "treat", "salt", "ball", "grapes", "treat", "squirrel", "ball", "chocolate", "treat", "salt"];
  return kinds.map((kind, index) => ({
    at: 0.7 + index * 1.35,
    lane: (seed + index * 2) % WALK_LANES,
    kind,
  }));
}
