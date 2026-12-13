import { fenceGuide, fenceGuideDescription, fenceGuidePath, fenceGuideResearched, fenceGuideTitle } from "./owner-consensus-fences";
import { vacuumGuidePath, vacuumGuideResearched, vacuumGuideTitle, vacuumGuideDescription, vacuumPicks } from "./owner-consensus-vacuums";

/** Every Golden Owner Consensus guide, for the /gear hub, sitemap, and llms text. */
export const ownerConsensusGuides = [
  {
    path: vacuumGuidePath,
    title: vacuumGuideTitle,
    description: vacuumGuideDescription,
    researched: vacuumGuideResearched,
    pickCount: vacuumPicks.length,
    blurb: "Upright, cordless stick, robot, and dog grooming vacuums, with the praise and the complaints Golden owners repeat.",
  },
  {
    path: fenceGuidePath,
    title: fenceGuideTitle,
    description: fenceGuideDescription,
    researched: fenceGuideResearched,
    pickCount: fenceGuide.picks.length,
    blurb: "GPS fences, a base-station wireless fence, a no-subscription GPS fence, and a no-static tracker, with drift, subscription, and thick-coat fit notes.",
  },
] as const;
