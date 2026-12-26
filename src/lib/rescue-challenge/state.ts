import { fillName, getDay } from "./days";
import { getGolden, isGoldenId } from "./goldens";
import type {
  ChallengeState,
  FinishSummary,
  GoldenId,
  Meters,
  WalkResult,
} from "./types";
import { skippedWalkResult, walkMeterDelta, walkSummary } from "./walk";

export const NAME_MAX = 20;
export const METER_MIN = 0;
export const METER_MAX = 100;
export const DISCLAIMER = "Educational only, not veterinary advice.";
export const CHRONICLE_CTA =
  "A free Chronicle to keep all your Golden's records and memories in one safe place.";
export const CHRONICLE_BUTTON = "Create your Chronicle";
export const GAME_PATH = "/rescue-challenge";
export const GAME_TITLE = "First 7 Days with a Rescue Golden";

export function clampMeter(value: number): number {
  if (!Number.isFinite(value)) return METER_MIN;
  return Math.min(METER_MAX, Math.max(METER_MIN, Math.round(value)));
}

export function applyDelta(meters: Meters, delta: Meters): Meters {
  return {
    trust: clampMeter(meters.trust + delta.trust),
    comfort: clampMeter(meters.comfort + delta.comfort),
  };
}

/** Keep a short, speakable name; empty or messy input falls back to the Golden’s default. */
export function normalizeGoldenName(raw: string, fallback: string): string {
  const cleaned = raw
    .replace(/[^\p{L}\p{M}\p{N}'’\- ]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, NAME_MAX);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function initialChallengeState(): ChallengeState {
  return {
    phase: "pick",
    goldenId: null,
    name: "",
    day: 1,
    trust: 0,
    comfort: 0,
    lastChoiceId: null,
    walk: null,
    history: [],
  };
}

export function startChallenge(goldenId: GoldenId, rawName: string): ChallengeState {
  const golden = getGolden(goldenId);
  return {
    phase: "story",
    goldenId,
    name: normalizeGoldenName(rawName, golden.defaultName),
    day: 1,
    trust: golden.start.trust,
    comfort: golden.start.comfort,
    lastChoiceId: null,
    walk: null,
    history: [],
  };
}

function requirePlaying(state: ChallengeState): asserts state is ChallengeState & { goldenId: GoldenId } {
  if (!state.goldenId || state.phase === "pick" || state.phase === "finish") {
    throw new Error("The challenge is not in a playable day.");
  }
}

export function finishWalk(state: ChallengeState, result: WalkResult): ChallengeState {
  requirePlaying(state);
  if (state.day !== 4) throw new Error("The walk round belongs to Day 4.");
  if (state.walk) throw new Error("The walk round is already finished.");
  const next = applyDelta({ trust: state.trust, comfort: state.comfort }, walkMeterDelta(result));
  return {
    ...state,
    ...next,
    walk: result,
    phase: "story",
  };
}

export function skipWalk(state: ChallengeState): ChallengeState {
  return finishWalk(state, skippedWalkResult());
}

export function choose(state: ChallengeState, choiceId: string): ChallengeState {
  requirePlaying(state);
  if (state.phase !== "story") throw new Error("Choices are only available on the story screen.");
  if (state.day === 4 && !state.walk) throw new Error("Finish or skip the Day 4 walk first.");
  const day = getDay(state.day);
  const choice = day.choices.find((entry) => entry.id === choiceId);
  if (!choice) throw new Error(`Unknown choice: ${choiceId}`);
  const next = applyDelta({ trust: state.trust, comfort: state.comfort }, choice.delta);
  return {
    ...state,
    ...next,
    lastChoiceId: choice.id,
    history: [...state.history, { day: state.day, choiceId: choice.id }],
    phase: "react",
  };
}

export function continueAfterReaction(state: ChallengeState): ChallengeState {
  requirePlaying(state);
  if (state.phase !== "react") throw new Error("Continue is only available after a reaction.");
  if (state.day >= 7) {
    return { ...state, phase: "finish" };
  }
  const nextDay = state.day + 1;
  return {
    ...state,
    day: nextDay,
    lastChoiceId: null,
    phase: nextDay === 4 ? "walk" : "story",
  };
}

export function currentChoice(state: ChallengeState) {
  if (!state.lastChoiceId) return null;
  return getDay(state.day).choices.find((choice) => choice.id === state.lastChoiceId) ?? null;
}

export function outcomeLabel(trust: number, comfort: number): string {
  const average = (trust + comfort) / 2;
  if (trust >= 80 && comfort >= 80) return "A settled forever friend";
  if (average >= 70) return "Trust is taking root";
  if (average >= 55) return "A hopeful first week";
  return "A gentle start, with more days ahead";
}

export function finishSummary(state: ChallengeState, origin = "https://www.goldenchronicle.com"): FinishSummary {
  if (!state.goldenId || state.phase !== "finish") {
    throw new Error("The finish screen needs a completed challenge.");
  }
  const golden = getGolden(state.goldenId);
  const outcome = outcomeLabel(state.trust, state.comfort);
  const shareText = [
    `I just spent the first 7 days with ${state.name}, a rescue Golden.`,
    `Trust ${state.trust} · Comfort ${state.comfort} · ${golden.badge}.`,
    `${outcome}.`,
    `Play ${GAME_TITLE}: ${origin}${GAME_PATH}`,
  ].join(" ");
  return {
    name: state.name,
    goldenId: golden.id,
    goldenHeadline: golden.headline,
    trust: state.trust,
    comfort: state.comfort,
    outcome,
    badge: golden.badge,
    shareText,
  };
}

export function reactionCopy(state: ChallengeState): { reaction: string; takeaway: string; href: string; label: string; walkNote: string | null } {
  const choice = currentChoice(state);
  if (!choice || !state.goldenId) throw new Error("No reaction to show.");
  return {
    reaction: fillName(choice.reaction, state.name),
    takeaway: choice.takeaway,
    href: choice.link.href,
    label: choice.link.label,
    walkNote: state.day === 4 && state.walk ? walkSummary(state.walk) : null,
  };
}

export function parseGoldenId(value: string | null): GoldenId | null {
  if (!value || !isGoldenId(value)) return null;
  return value;
}
