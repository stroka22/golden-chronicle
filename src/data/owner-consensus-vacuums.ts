/**
 * "Golden Owner Consensus" guide: best vacuums for Golden Retriever hair.
 *
 * These picks synthesize recurring praise, complaints, and coat-fit comments from
 * Golden Retriever owners in public communities, plus manufacturer specs. It is
 * not in-house lab testing. Every claim below is our own paraphrase. Do not copy
 * Amazon reviews, and do not add a price, a star rating, or an ASIN that has not
 * been opened on amazon.com/dp/<ASIN> and matched to the exact model.
 */

export const vacuumGuideSlug = "best-vacuums-for-golden-retriever-hair" as const;
export const vacuumGuidePath = "/gear/best-vacuums-for-golden-retriever-hair" as const;
export const vacuumGuideTitle = "Best Vacuums for Golden Retriever Hair: A Golden Owner Consensus";
export const vacuumGuideShortTitle = "Vacuums for Golden hair";
export const vacuumGuideDescription =
  "What Golden Retriever owners keep recommending, and complaining about, for upright, cordless stick, robot, and dog grooming vacuums. Synthesized from owner communities and maker specs, not lab testing. No prices.";
/** Date the owner threads were read and each ASIN page was opened. */
export const vacuumGuideResearched = "2026-12-13";
export const vacuumGuideResearchedLabel = "Dec 13, 2026";

export type ConsensusCategoryId = "upright" | "cordless" | "robot" | "grooming";

export type ConsensusPick = {
  id: ConsensusCategoryId;
  /** Quick-pick pill label. */
  pill: string;
  /** Category badge on the card. */
  badge: string;
  asin: string;
  /** Exact Amazon listing title at the time of the check. */
  listingTitle: string;
  displayName: string;
  /** A short factual spec phrase for the Thing description. */
  specNote: string;
  verdict: string;
  loves: readonly string[];
  complaints: readonly string[];
  coatFit: string;
  /** How strong the owner discussion behind this pick is. Shown honestly. */
  evidence: string;
};

export const vacuumPicks: readonly ConsensusPick[] = [
  {
    id: "upright",
    pill: "Upright",
    badge: "Best upright for weekly deep cleans",
    asin: "B00JH98GR4",
    listingTitle: "Shark Navigator Lift-Away Vacuum, HEPA, Carpet and Pet Hair, Blue, NV360",
    displayName: "Shark Navigator Lift-Away (NV360)",
    specNote: "corded upright with a Lift-Away pod and a 0.9-quart dust cup",
    verdict:
      "The corded Shark Lift-Away is the upright Golden owners name most often as their deep-clean workhorse. It is not a one-machine answer for a heavy shedder, but it is also less expensive than the Dyson, Miele, and Sebo machines owners name alongside it.",
    loves: [
      "Golden owners name the Lift-Away often. One calls it a lifesaver, and a four-Golden household uses it for the weekly deep clean next to a robot and a Dyson stick for daily pickup.",
      "Owners say corded suction is what pulls hair out of carpet, which is why several steer Golden households toward a corded machine.",
      "The lift-away pod and hose reach stairs and sofas, which is where Golden hair collects.",
    ],
    complaints: [
      "One owner of two Goldens and a long-haired cat says even this is not enough alone and adds a daily stick vacuum and a carpet rake.",
      "The 0.9-quart dust cup listed on Amazon fills fast in a heavy shed, so expect to empty it several times per vacuuming.",
      "In a separate r/VacuumCleaners thread, a long-haired German Shepherd owner reported hair jamming the brushroll bearings on a different Shark (the DuoClean). That is not this model, but it is the failure to watch for on any bagless upright with a brushroll.",
    ],
    coatFit:
      "Cut or comb tangled undercoat off the brushroll after every few uses, and rake a heavily shedding carpet first, as one owner suggests. If dander worries you, owners who want a bagged HEPA machine point to Miele and Sebo canisters, which cost far more.",
    evidence: "Strong: the Shark Lift-Away comes up repeatedly in Golden owner threads.",
  },
  {
    id: "cordless",
    pill: "Cordless",
    badge: "Best cordless stick for daily pickup",
    asin: "B0CT97D9R2",
    listingTitle:
      "Dyson V15 Detect Plus Cordless Vacuum, Illumination Reveals dust, 240AW, 3 Power Modes, Up to 60 Minutes, Deep Cleans Hard Floors and Carpets, Detangles pet Hair, Converts to Handheld",
    displayName: "Dyson V15 Detect Plus",
    specNote: "cordless stick that converts to a handheld, with a laser-illuminated hard-floor head",
    verdict:
      "Dyson is the cordless brand Golden owners cite most. Owners named the V10, V12, V15, and Animal lines. We link the V15 Detect Plus because it is the current V15 listing, so read the praise below as praise for the Dyson stick family.",
    loves: [
      "A V15 owner, who has since gone carpet-free, called the amount of fur it pulled from carpet mind-blowing.",
      "The V15 owner also likes the angled laser head that makes fur on hard floors easy to see.",
      "A V10 owner reports about seven years of use, with replacement parts available and DIY repairs possible.",
    ],
    complaints: [
      "Small bins mean frequent emptying in a shedding season. Owners use a stick for daily touch-ups, not as the only vacuum.",
      "Some owners dislike having to hold the trigger the entire time. One switched to a Samsung stick with an on/off button and a bin that is easier to clean.",
      "An owner who later bought a Sebo canister said the Dyson had been leaving a surprising amount of fur in the carpet.",
      "It is the priciest stick in the threads, and several owners point to cheaper Shark or Ryobi sticks.",
    ],
    coatFit:
      "Empty the bin after each room, and comb undercoat tangles off the brush bar. Use it for sofas, stairs, and the car on Golden hair with the handheld conversion, not as your only deep clean on thick rugs.",
    evidence: "Strong: Dyson sticks are the most-named cordless in the Golden threads, though owners disagree on whether it is worth the cost.",
  },
  {
    id: "robot",
    pill: "Robot",
    badge: "Best robot for daily floor upkeep",
    asin: "B0DSP8J476",
    listingTitle:
      "roborock Qrevo S5V Robot Vacuum and Mop, FlexiArm Edge Mopping | 12,000Pa, Dual Zero-Tangle System, Smart Obstacle Avoidance, 10mm Mop Lifting, Auto Mop Washing&Drying, Self-Emptying",
    displayName: "Roborock Qrevo S5V",
    specNote: "self-emptying robot vacuum and mop with a dual zero-tangle roller system",
    verdict:
      "When Golden owners ask which robot will not jam, Roborock is the brand that keeps coming back, specifically its split or dual anti-tangle rollers. One owner names the Qrevo S5V directly, and others praise the related Qrevo Curv.",
    loves: [
      "A split roller that Golden hair does not wrap around, so owners skip the scissors-on-the-axle job that Roombas gave them.",
      "Owners run it every day with one to two Goldens and report no jams, and owners advise buying a self-emptying model so the bin is not a daily chore.",
      "Mopping helps on hardwood floors where fur and kibble crumbs mix.",
    ],
    complaints: [
      "You still need to clean the roller periodically. One Qrevo owner does it every few months, and another says it occasionally snags on tight hair clumps.",
      "One owner says it jammed only when they cut back to running it every three days. Two Goldens produce a lot of hair between runs.",
      "A robot skims the top of rugs. A RobotVacuums poster says their old robot left hair buried in rugs and they still pull out a regular vacuum.",
      "It is a premium purchase. Owners also mention Eufy and cheaper Roborock models working for them.",
    ],
    coatFit:
      "Schedule it daily in shedding season, pick up cords and socks first, and still plan on a corded vacuum for rugs. Our checked list also has two other robots on the best vacuums guide.",
    evidence: "Strong: several Golden-owner threads, though they name a few Roborock models rather than one.",
  },
  {
    id: "grooming",
    pill: "Dog Grooming Vacuum",
    badge: "Best grooming vacuum for heavy shedders",
    asin: "B0BD4WRWXY",
    listingTitle:
      "Neakasa P2 Pro Dog Grooming Kit, Dog Clippers Vacuum Suction 99% Hair, Pet Grooming with 5 Proven Tools, 2L Large-Capacity Easy Empty Dustbin for Dogs Cats Animals",
    displayName: "Neakasa P2 Pro Dog Grooming Kit",
    specNote: "corded grooming vacuum with five attachments, a 2-liter bin, and a detachable hose",
    verdict:
      "For a big double-coated dog, the P2 Pro's larger bin and longer hose are what set it apart from smaller grooming vacuums. This is the thinnest category for owner discussion, so this pick leans more on published reviews and maker specs than on Reddit.",
    loves: [
      "The brush and rake release hair straight into the vacuum, so fur goes into the bin instead of onto your floor.",
      "A 2-liter bin and a 1.5 m detachable hose are built for long sessions on large dogs, per the maker and a published review.",
      "The maker rates an eco mode at 52 dB. That is a maker claim, and one reviewer says it helps ease in a wary pet.",
    ],
    complaints: [
      "The clipper takes practice. For a Golden, treat it as an extra and stick to the brush and rake for the coat.",
      "As of October 2026 a reviewer noted no independent lab had measured its noise or suction, so the 52 dB figure is unverified.",
      "A Japanese review roundup of owner comments mentions that it is bulky to store and that hair can clog the filter, so plan on cleaning it.",
      "Some dogs fear the vacuum noise. Introduce it slowly with treats.",
    ],
    coatFit:
      "Use the rake on the body only, not the legs, head, or tail, and brush before the bath. It catches loose hair as you groom. It does not replace brushing, and it does not stop shedding season.",
    evidence: "Thinner: little Golden-specific owner discussion, so this pick leans on published reviews and maker specs.",
  },
];

export const vacuumThemes: readonly { heading: string; body: string }[] = [
  {
    heading: "Brushroll design beats raw suction",
    body: "Several owners repeat it: a standard bristle brush wraps with long undercoat. Split, dual, or rubber rollers are what they credit for fewer jams.",
  },
  {
    heading: "Hair wraps the axle and bearings",
    body: "The most common failure story is hair packed around the roller ends. Check and clean it on a schedule.",
  },
  {
    heading: "Small bins fill in one room",
    body: "Cordless sticks and bagless uprights fill quickly in a heavy shed. Self-emptying robots and bagged canisters are how owners avoid the daily empty.",
  },
  {
    heading: "Many owners run two machines",
    body: "The common combo is a robot or stick for daily pickup and a corded vacuum or carpet rake for weekly depth.",
  },
  {
    heading: "Dander points to bags and HEPA",
    body: "Some owners who care about dander lean toward bagged HEPA canisters from Miele and Sebo, and note that they cost far more.",
  },
  {
    heading: "Grooming vacuums trade noise for tidiness",
    body: "They catch hair as you brush, but some dogs need slow, treat-based introduction to the sound and hose.",
  },
];

export const vacuumSources: readonly { label: string; href: string }[] = [
  { label: "r/goldenretrievers: best pet vacuum?", href: "https://www.reddit.com/r/goldenretrievers/comments/1xl7p2x/best_pet_vacuum/" },
  { label: "r/goldenretrievers: Vacuum advice please", href: "https://www.reddit.com/r/goldenretrievers/comments/1om0qew/vacuum_advice_please/" },
  { label: "r/goldenretrievers: What vacuum do you use for your golden babies?", href: "https://www.reddit.com/r/goldenretrievers/comments/1nnni3w/what_vacuum_do_you_use_for_your_golden_babies/" },
  { label: "r/goldenretrievers: Suggestions for cordless vacuums in golden retriever household?", href: "https://www.reddit.com/r/goldenretrievers/comments/1ilh8ve/suggestions_for_cordless_vacuums_in_golden/" },
  { label: "r/goldenretrievers: best robot vacuum for golden retrievers that doesn't jam every few days?", href: "https://www.reddit.com/r/goldenretrievers/comments/1rymg5d/best_robot_vacuum_for_golden_retrievers_that/" },
  { label: "r/goldenretrievers: Vacuum robot-golden retriever fur", href: "https://www.reddit.com/r/goldenretrievers/comments/1rusw3b/vacuum_robotgolden_retriever_fur/" },
  { label: "r/RobotVacuums: Which one would you pick for a golden retriever, hard floors, and rugs?", href: "https://www.reddit.com/r/RobotVacuums/comments/1xmh9ls/which_one_would_you_pick_for_a_golden_retriever/" },
  { label: "r/VacuumCleaners: Best upright for pet hair and carpet?", href: "https://www.reddit.com/r/VacuumCleaners/comments/1r6lzfg/best_upright_for_pet_hair_and_carpet/" },
  { label: "Top Trusted Products: Neakasa P2 Pro review (maker specs and hands-on notes)", href: "https://toptrustedproducts.com/review/neakasa-p2-pro-review/" },
];

export const vacuumFaqs: readonly { question: string; answer: string }[] = [
  {
    question: "Do I need a special vacuum for Golden Retriever hair?",
    answer:
      "You need the right brushroll more than extra suction. Golden owners say long undercoat wraps standard bristle rollers, so they favor split, dual, or rubber rollers and a bin or bag big enough to last through a room. Plan on cleaning the roller whatever you buy.",
  },
  {
    question: "Are robot vacuums worth it for a Golden?",
    answer:
      "Many owners say yes for daily upkeep, if the robot has an anti-tangle roller and a self-emptying base, and if you run it daily during a shed. It will not pull buried hair out of thick rugs, so most owners keep a corded vacuum or carpet rake too.",
  },
  {
    question: "Does a dog grooming vacuum replace brushing?",
    answer:
      "No. It catches loose hair as you brush so it does not land on the floor. You still brush the coat, and some dogs need a slow, treat-based introduction to the noise and hose. A manual brush routine still matters.",
  },
  {
    question: "Should I buy a bagged or bagless vacuum for a Golden?",
    answer:
      "Bagless is cheaper and easy to empty but fills quickly in a heavy shed. Owners who worry about dander or want fewer empties lean toward bagged HEPA models, which cost much more. Goldens are not hypoallergenic, so a sealed HEPA path helps allergy-prone households but does not change the shedding.",
  },
];

export const vacuumLibraryLinks = [
  "grooming-and-shedding",
  "shedding-season",
  "spring-shedding",
  "choosing-a-brush",
  "do-goldens-shed",
  "are-goldens-hypoallergenic",
] as const;
