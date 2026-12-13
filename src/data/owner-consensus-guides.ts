import { bedGuide, bedGuideDescription, bedGuidePath, bedGuideTitle } from "./owner-consensus-beds";
import { carGuide, carGuideDescription, carGuidePath, carGuideTitle } from "./owner-consensus-car";
import { dryerGuide, dryerGuideDescription, dryerGuidePath, dryerGuideTitle } from "./owner-consensus-dryers";
import { fenceGuide, fenceGuideDescription, fenceGuidePath, fenceGuideResearched, fenceGuideTitle } from "./owner-consensus-fences";
import { researchedIso } from "./owner-consensus-shared";
import { vacuumFaqs, vacuumGuidePath, vacuumGuideResearched, vacuumGuideTitle, vacuumGuideDescription, vacuumPicks } from "./owner-consensus-vacuums";

/** Every Golden Owner Consensus guide, for the /gear hub, sitemap, llms text, and the all-guides test. */
export const ownerConsensusGuides = [
  {
    path: vacuumGuidePath,
    title: vacuumGuideTitle,
    description: vacuumGuideDescription,
    researched: vacuumGuideResearched,
    pickCount: vacuumPicks.length,
    blurb: "Upright, cordless stick, robot, and dog grooming vacuums, with the praise and the complaints Golden owners repeat.",
    picks: vacuumPicks,
    faqs: vacuumFaqs,
  },
  {
    path: fenceGuidePath,
    title: fenceGuideTitle,
    description: fenceGuideDescription,
    researched: fenceGuideResearched,
    pickCount: fenceGuide.picks.length,
    blurb: "GPS fences, a base-station wireless fence, a no-subscription GPS fence, and a no-static tracker, with drift, subscription, and thick-coat fit notes.",
    picks: fenceGuide.picks,
    faqs: fenceGuide.faqs,
  },
  {
    path: dryerGuidePath,
    title: dryerGuideTitle,
    description: dryerGuideDescription,
    researched: researchedIso,
    pickCount: dryerGuide.picks.length,
    blurb: "Flying Pig, Shelandy, K-9 II, and Shernbao force dryers, with notes on heat, noise, and the circuit breakers they trip.",
    picks: dryerGuide.picks,
    faqs: dryerGuide.faqs,
  },
  {
    path: bedGuidePath,
    title: bedGuideTitle,
    description: bedGuideDescription,
    researched: researchedIso,
    pickCount: bedGuide.picks.length,
    blurb: "A premium foam bed, a budget chaise, a washable sofa bed, and an elevated cot, with notes on flattening foam and size labels.",
    picks: bedGuide.picks,
    faqs: bedGuide.faqs,
  },
  {
    path: carGuidePath,
    title: carGuideTitle,
    description: carGuideDescription,
    researched: researchedIso,
    pickCount: carGuide.picks.length,
    blurb: "A CPS-certified harness plus a hammock, a hard-bottom extender, and a cargo liner for muddy, shedding Goldens.",
    picks: carGuide.picks,
    faqs: carGuide.faqs,
  },
] as const;
