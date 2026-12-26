import type { GoldenId, GoldenProfile } from "./types";

export const rescueGoldens: readonly GoldenProfile[] = [
  {
    id: "barnaby",
    defaultName: "Barnaby",
    ageLabel: "8 years",
    headline: "A gentle senior who is stiff after naps and slow to trust at first.",
    traits: ["Soft eyes", "Needs a warm bed", "Trust comes slowly"],
    start: { trust: 32, comfort: 46 },
    badge: "Quiet Courage",
  },
  {
    id: "sunny",
    defaultName: "Sunny",
    ageLabel: "1 year",
    headline: "A bouncy stray with endless energy and zero leash manners.",
    traits: ["Always ready", "Leash is a mystery", "Heart on the sleeve"],
    start: { trust: 54, comfort: 36 },
    badge: "Sunshine Walker",
  },
  {
    id: "clover",
    defaultName: "Clover",
    ageLabel: "5 months",
    headline: "A shy shelter puppy who is overwhelmed by new sounds.",
    traits: ["Big paws", "Startles easily", "Watches everything"],
    start: { trust: 30, comfort: 24 },
    badge: "Brave Little Shadow",
  },
];

export function getGolden(id: GoldenId): GoldenProfile {
  const golden = rescueGoldens.find((entry) => entry.id === id);
  if (!golden) throw new Error(`Unknown rescue Golden: ${id}`);
  return golden;
}

export function isGoldenId(value: string): value is GoldenId {
  return rescueGoldens.some((golden) => golden.id === value);
}
