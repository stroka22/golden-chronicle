export const GOLDEN_IDS = ["barnaby", "sunny", "clover"] as const;
export type GoldenId = (typeof GOLDEN_IDS)[number];

export type Meters = { trust: number; comfort: number };

export type CareLink = { href: string; label: string };

export type RescueChoice = {
  id: string;
  label: string;
  reaction: string;
  takeaway: string;
  delta: Meters;
  link: CareLink;
};

export type RescueDay = {
  day: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  title: string;
  kicker: string;
  stories: Record<GoldenId, string>;
  choices: readonly [RescueChoice, RescueChoice, RescueChoice];
};

export type GoldenProfile = {
  id: GoldenId;
  defaultName: string;
  ageLabel: string;
  headline: string;
  traits: readonly [string, string, string];
  start: Meters;
  badge: string;
};

export type WalkResult = {
  collected: number;
  hits: number;
  skipped: boolean;
};

export type ChoiceRecord = { day: number; choiceId: string };

export type ChallengePhase = "pick" | "story" | "walk" | "react" | "finish";

export type ChallengeState = {
  phase: ChallengePhase;
  goldenId: GoldenId | null;
  name: string;
  day: number;
  trust: number;
  comfort: number;
  lastChoiceId: string | null;
  walk: WalkResult | null;
  history: ChoiceRecord[];
};

export type FinishSummary = {
  name: string;
  goldenId: GoldenId;
  goldenHeadline: string;
  trust: number;
  comfort: number;
  outcome: string;
  badge: string;
  shareText: string;
};
