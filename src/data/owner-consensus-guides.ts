import { dogBootGuide, dogBootGuideDescription, dogBootGuidePath, dogBootGuideResearched, dogBootGuideTitle } from "./owner-consensus-dog-boots";
import { dogGateGuide, dogGateGuideDescription, dogGateGuidePath, dogGateGuideResearched, dogGateGuideTitle } from "./owner-consensus-dog-gates";
import { couchCoverGuide, couchCoverGuideDescription, couchCoverGuidePath, couchCoverGuideResearched, couchCoverGuideTitle } from "./owner-consensus-couch-covers";
import { ballLauncherGuide, ballLauncherGuideDescription, ballLauncherGuidePath, ballLauncherGuideResearched, ballLauncherGuideTitle } from "./owner-consensus-ball-launchers";
import { nailGrinderGuide, nailGrinderGuideDescription, nailGrinderGuidePath, nailGrinderGuideResearched, nailGrinderGuideTitle } from "./owner-consensus-nail-grinders";
import { chewToyGuide, chewToyGuideDescription, chewToyGuidePath, chewToyGuideResearched, chewToyGuideTitle } from "./owner-consensus-chew-toys";
import { coolingMatGuide, coolingMatGuideDescription, coolingMatGuidePath, coolingMatGuideResearched, coolingMatGuideTitle } from "./owner-consensus-cooling-mats";
import { cameraGuide, cameraGuideDescription, cameraGuidePath, cameraGuideResearched, cameraGuideTitle } from "./owner-consensus-cameras";
import { bedGuide, bedGuideDescription, bedGuidePath, bedGuideTitle } from "./owner-consensus-beds";
import { carGuide, carGuideDescription, carGuidePath, carGuideTitle } from "./owner-consensus-car";
import { crateGuide, crateGuideDescription, crateGuidePath, crateGuideResearched, crateGuideTitle } from "./owner-consensus-crates";
import { dryerGuide, dryerGuideDescription, dryerGuidePath, dryerGuideTitle } from "./owner-consensus-dryers";
import { feederGuide, feederGuideDescription, feederGuidePath, feederGuideResearched, feederGuideTitle } from "./owner-consensus-feeders";
import { fenceGuide, fenceGuideDescription, fenceGuidePath, fenceGuideResearched, fenceGuideTitle } from "./owner-consensus-fences";
import { lifeJacketGuide, lifeJacketGuideDescription, lifeJacketGuidePath, lifeJacketGuideResearched, lifeJacketGuideTitle } from "./owner-consensus-life-jackets";
import { mobilityGuide, mobilityGuideDescription, mobilityGuidePath, mobilityGuideResearched, mobilityGuideTitle } from "./owner-consensus-mobility";
import { pawCleanerGuide, pawCleanerGuideDescription, pawCleanerGuidePath, pawCleanerGuideResearched, pawCleanerGuideTitle } from "./owner-consensus-paw-cleaners";
import { purifierGuide, purifierGuideDescription, purifierGuidePath, purifierGuideResearched, purifierGuideTitle } from "./owner-consensus-purifiers";
import { rampGuide, rampGuideDescription, rampGuidePath, rampGuideResearched, rampGuideTitle } from "./owner-consensus-ramps";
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
  {
    path: rampGuidePath,
    title: rampGuideTitle,
    description: rampGuideDescription,
    researched: rampGuideResearched,
    pickCount: rampGuide.picks.length,
    blurb: "Telescoping and folding car and SUV ramps, with notes on length, grip, wobble, and Goldens who refuse to climb.",
    picks: rampGuide.picks,
    faqs: rampGuide.faqs,
  },
  {
    path: purifierGuidePath,
    title: purifierGuideTitle,
    description: purifierGuideDescription,
    researched: purifierGuideResearched,
    pickCount: purifierGuide.picks.length,
    blurb: "Coway, Levoit, Winix, and Blueair purifiers, with notes on clogged pre-filters, dog smell, filter costs, and what a purifier cannot catch.",
    picks: purifierGuide.picks,
    faqs: purifierGuide.faqs,
  },
  {
    path: feederGuidePath,
    title: feederGuideTitle,
    description: feederGuideDescription,
    researched: feederGuideResearched,
    pickCount: feederGuide.picks.length,
    blurb: "Two floor-level slow bowls and two food toys, with notes on maze depth, frustration, drool, and why the bowl stays on the floor.",
    picks: feederGuide.picks,
    faqs: feederGuide.faqs,
  },
  {
    path: crateGuidePath,
    title: crateGuideTitle,
    description: crateGuideDescription,
    researched: crateGuideResearched,
    pickCount: crateGuide.picks.length,
    blurb: "42-inch wire crates, a hard-sided travel kennel, and a folding soft crate, with notes on divider panels, double doors, airflow, and chewers.",
    picks: crateGuide.picks,
    faqs: crateGuide.faqs,
  },
  {
    path: lifeJacketGuidePath,
    title: lifeJacketGuideTitle,
    description: lifeJacketGuideDescription,
    researched: lifeJacketGuideResearched,
    pickCount: lifeJacketGuide.picks.length,
    blurb: "Ruffwear, Outward Hound, Kurgo, and Hurtta vests, with notes on chest-girth sizing, lift handles for 75+ lb Goldens, chin floats, and double-coat chafing.",
    picks: lifeJacketGuide.picks,
    faqs: lifeJacketGuide.faqs,
  },
  {
    path: cameraGuidePath,
    title: cameraGuideTitle,
    description: cameraGuideDescription,
    researched: cameraGuideResearched,
    pickCount: cameraGuide.picks.length,
    blurb: "Furbo, Petcube, and Wyze cameras, with notes on treat tossing, subscriptions, pan-and-tilt coverage, and checking on a Golden home alone.",
    picks: cameraGuide.picks,
    faqs: cameraGuide.faqs,
  },
  {
    path: pawCleanerGuidePath,
    title: pawCleanerGuideTitle,
    description: pawCleanerGuideDescription,
    researched: pawCleanerGuideResearched,
    pickCount: pawCleanerGuide.picks.length,
    blurb: "MudBuster and other large-breed paw cleaner cups, with notes on Large sizing for wide Golden paws, toe feathering, winter salt, and drying.",
    picks: pawCleanerGuide.picks,
    faqs: pawCleanerGuide.faqs,
  },
  {
    path: mobilityGuidePath,
    title: mobilityGuideTitle,
    description: mobilityGuideDescription,
    researched: mobilityGuideResearched,
    pickCount: mobilityGuide.picks.length,
    blurb: "Help 'Em Up lift harnesses, a GingerLead rear sling, and a rear-leg wheelchair for aging Goldens, with notes on sizing, male cutouts, and the owner's back.",
    picks: mobilityGuide.picks,
    faqs: mobilityGuide.faqs,
  },
  {
    path: chewToyGuidePath,
    title: chewToyGuideTitle,
    description: chewToyGuideDescription,
    researched: chewToyGuideResearched,
    pickCount: chewToyGuide.picks.length,
    blurb: "A softer puppy KONG, a treat-dispensing Toppl, the tougher KONG Extreme, and a Benebone Wishbone, with notes on teething hardness, sizing up, and supervision.",
    picks: chewToyGuide.picks,
    faqs: chewToyGuide.faqs,
  },
  {
    path: coolingMatGuidePath,
    title: coolingMatGuideTitle,
    description: coolingMatGuideDescription,
    researched: coolingMatGuideResearched,
    pickCount: coolingMatGuide.picks.length,
    blurb: "Gel pads and water-filled cooling mats sized for big Goldens, with notes on dogs that avoid or chew mats, shade, and heat safety.",
    picks: coolingMatGuide.picks,
    faqs: coolingMatGuide.faqs,
  },
  {
    path: nailGrinderGuidePath,
    title: nailGrinderGuideTitle,
    description: nailGrinderGuideDescription,
    researched: nailGrinderGuideResearched,
    pickCount: nailGrinderGuide.picks.length,
    blurb: "Rechargeable grinders and manual clippers for thick Golden nails, with advice on paw fur, the quick, and helping nervous dogs.",
    picks: nailGrinderGuide.picks,
    faqs: nailGrinderGuide.faqs,
  },
  {
    path: ballLauncherGuidePath,
    title: ballLauncherGuideTitle,
    description: ballLauncherGuideDescription,
    researched: ballLauncherGuideResearched,
    pickCount: ballLauncherGuide.picks.length,
    blurb: "Automatic ball launchers and a large handheld thrower, with honest notes on 2.5-inch versus 3-inch balls and supervising fetch.",
    picks: ballLauncherGuide.picks,
    faqs: ballLauncherGuide.faqs,
  },
  {
    path: couchCoverGuidePath,
    title: couchCoverGuideTitle,
    description: couchCoverGuideDescription,
    researched: couchCoverGuideResearched,
    pickCount: couchCoverGuide.picks.length,
    blurb: "Waterproof throws and anchored sofa covers for shedding Goldens, with notes on waterproof versus water-resistant fabric, fit, and washing.",
    picks: couchCoverGuide.picks,
    faqs: couchCoverGuide.faqs,
  },
  {
    path: dogBootGuidePath,
    title: dogBootGuideTitle,
    description: dogBootGuideDescription,
    researched: dogBootGuideResearched,
    pickCount: dogBootGuide.picks.length,
    blurb: "All-season boots, insulated winter boots, and rubber booties for Golden paws in snow, salt, and hot pavement, with sizing by paw width.",
    picks: dogBootGuide.picks,
    faqs: dogBootGuide.faqs,
  },
  {
    path: dogGateGuidePath,
    title: dogGateGuideTitle,
    description: dogGateGuideDescription,
    researched: dogGateGuideResearched,
    pickCount: dogGateGuide.picks.length,
    blurb: "Extra-tall, extra-wide, and auto-close gates for Goldens that jump, climb, or lean, with notes on mounting and fit gaps.",
    picks: dogGateGuide.picks,
    faqs: dogGateGuide.faqs,
  },
] as const;
