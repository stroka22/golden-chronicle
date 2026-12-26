/**
 * "Golden Owner Consensus" guide: air purifiers for Golden hair, dander, and dog smell.
 * Synthesized in our own words from owner threads, published roundups, and maker
 * specs. Not lab testing. No prices, star ratings, or unverified ASINs.
 */

import type { ConsensusGuide } from "./owner-consensus-types";
import { consensusMethod } from "./owner-consensus-shared";

export const purifierGuidePath = "/gear/best-air-purifiers-for-golden-retriever-hair" as const;
export const purifierGuideTitle = "Best Air Purifiers for Golden Retriever Hair & Dander (Owner Consensus)";
export const purifierGuideDescription =
  "What dog owners say about air purifiers in a home with a shedding, double-coated Golden: pre-filters that clog, dander versus floor hair, dog smell, filter costs, and noise. Synthesized from owner threads, published roundups, and maker specs, not lab testing. No prices.";
export const purifierGuideResearched = "2026-12-15";

export const purifierGuide: ConsensusGuide = {
  slug: "best-air-purifiers-for-golden-retriever-hair",
  path: purifierGuidePath,
  heroImage: {
    src: "/images/articles/golden-retriever-beside-air-purifier-living-room.webp",
    alt: "A Golden Retriever lying on a rug in a bright living room beside a tall white air purifier",
    caption: "A Golden resting beside an air purifier.",
  },
  title: purifierGuideTitle,
  shortTitle: "Air purifiers for dog hair",
  description: purifierGuideDescription,
  kicker: "Golden Owner Consensus",
  researched: purifierGuideResearched,
  researchedLabel: "Dec 15, 2026",
  intro: [
    "A Golden sheds all year and blows its undercoat in heavier seasons. Most of that hair falls to the floor, but fine hair, dander, and dog smell hang in the air, and that is the part a purifier can help with.",
    "Set expectations first: a purifier does not replace the vacuum. What owners and published guides stress is a washable pre-filter you clean often, enough airflow for the room, and filter costs you can live with.",
  ],
  picksCountWord: "four",
  methodParagraphs: consensusMethod(
    "r/goldenretrievers, published air purifier roundups for pet owners, and maker specs",
    "Golden-owner discussion of individual purifier models is thin, so most of the detail here comes from maker specs and published roundups, and each card says so.",
  ),
  preBuy: {
    heading: "Size it to the room, and plan for filters",
    body: "Check the room size the maker gives at about 4.8 air changes an hour (the figure many listings give as AHAM-verified) against the room where your Golden spends the day, not the larger one-hour figure in big type. Then look up the replacement filter cost: an owner in an r/goldenretrievers thread calls filters the overlooked cost of these machines.",
    links: [
      { label: "Do Goldens shed? In the Golden library", href: "/library/do-goldens-shed" },
      { label: "Are Goldens hypoallergenic?", href: "/library/are-goldens-hypoallergenic" },
    ],
  },
  themesHeading: "What owners keep saying",
  themes: [
    {
      heading: "It catches floating hair and dander, not the hair on the rug",
      body: "A published pet guide we read puts it plainly: shed hair is heavy and mostly settles before a purifier can pull it in, so the real help is with dander and the loose fur that drifts past the intake. Keep vacuuming; the purifier works alongside it.",
    },
    {
      heading: "The pre-filter is where Golden hair ends up",
      body: "Published guides say a heavy shedder can cover a pre-filter in days during coat season, so a washable one is close to essential. An r/goldenretrievers owner says the hair-catching pre-filter on their Winix gets changed every one to two months, with the main filters every six to twelve.",
    },
    {
      heading: "Filter costs add up",
      body: "In an r/goldenretrievers thread, one owner warns that replacement filters are an overlooked cost, and that some models need separate carbon and HEPA filters. Cheaper third-party filters exist, but the same owner says quality varies. Price the filters before you buy the machine.",
    },
    {
      heading: "Owners notice less dog smell",
      body: "One r/goldenretrievers owner says guests stopped noticing the dog smell after they started running a purifier. Published guides add that dog odor is a job for the carbon stage, which is why carbon-heavy models get picked for smell.",
    },
    {
      heading: "Quiet matters if it runs all day",
      body: "To help, a purifier has to run, often around the clock. Owners mention sleep modes, and one says their unit got noisier over time on its sleep setting. If it will sit in a bedroom, the low-speed noise matters more than the top speed.",
    },
  ],
  picks: [
    {
      id: "coway-mighty",
      pill: "Coway Mighty",
      badge: "Golden-owner pick",
      asin: "B00BTKAPUU",
      listingTitle:
        "COWAY Air Purifier for Home Up to 1,748ft², HEPA Filter for Smoke, Allergies, Pet Dander, Odor, Air Quality Monitor, Auto&Eco Mode, Timer, Filter Indicator, 3yr Warranty, Mighty AP-1512HH, Black",
      displayName: "Coway Airmega Mighty AP-1512HH air purifier",
      specNote: "four-stage purifier with a washable pre-filter, a deodorization filter, and a HEPA filter, with auto mode, per the listing",
      verdict:
        "The model with the most direct Golden-owner praise in the threads we read: one owner liked it enough to buy a second for their home. A long-running, mid-size unit with a washable pre-filter.",
      loves: [
        "An r/goldenretrievers owner says it made a difference and bought a second one.",
        "A washable pre-filter, a deodorization filter, and HEPA, per the listing.",
        "Filter alerts for when to clean the pre-filter and replace filters, per the listing.",
      ],
      complaints: [
        "The listing names a bipolar ionizing device; a published review says the ionizer can be switched off, so check the setting if you prefer it off.",
        "Mid-size, so a big open-plan room may need a larger unit or two.",
        "Ongoing filter costs, like every purifier here.",
      ],
      coatFit:
        "Put it in the room where your Golden naps, and rinse the pre-filter more often during coat blowouts. It handles floating hair and dander; the floor still needs a vacuum.",
      evidence:
        "Moderate: direct praise from an r/goldenretrievers owner who bought two, plus published reviews. Little detailed Golden feedback beyond that.",
    },
    {
      id: "levoit-vital-200s-p",
      pill: "Levoit Vital 200S-P",
      badge: "Built around pet hair",
      asin: "B0BGPF71Q6",
      listingTitle: "LEVOIT Smart Air Purifier for Home Large Room up to 1875 Ft² Vital 200S-P",
      displayName: "Levoit Vital 200S-P smart air purifier",
      specNote: "AHAM-verified for 388 sq ft at 4.8 air changes an hour, U-shaped pet-hair inlet, washable pre-filter, carbon layer, per the listing",
      verdict:
        "The model most published pet roundups we read put first, designed around pet hair with a U-shaped inlet and a pre-filter you can vacuum or wash.",
      loves: [
        "A U-shaped air inlet meant to catch pet hair, per the listing.",
        "A vacuumable, washable pre-filter in front of the main filter, per the listing.",
        "Named the top overall pick in more than one published pet roundup we read.",
      ],
      complaints: [
        "Sized for about 388 sq ft at the higher air-change rate, so a big great room may need more.",
        "A published pet guide suggests a different model if strong odor is your main problem.",
        "We found no detailed Golden-owner reports on this model in owner threads.",
      ],
      coatFit:
        "A sensible living-room or bedroom unit for a shedding Golden. Check the pre-filter weekly during spring and fall shedding, because that is where the undercoat collects.",
      evidence:
        "Thin for owners, strong for roundups: several published pet guides lead with it, but we found little Golden-owner discussion of this exact model.",
    },
    {
      id: "winix-5530",
      pill: "Winix 5530",
      badge: "Carbon for dog smell",
      asin: "B0GVLNG9DZ",
      listingTitle:
        "WINIX 5530 Air Purifier (New Generation of 5500-2 with App Control) for Home Large Room Up to 1882 Ft² in 1 Hr, True HEPA, High Deodorization Carbon Filter and Auto Mode, Captures Pet Allergies, Smoke",
      displayName: "Winix 5530 air purifier",
      specNote: "AHAM-verified at 392 sq ft, washable fine-mesh pre-filter, carbon filter, and True HEPA, with PlasmaWave, per the listing",
      verdict:
        "The newer version of the Winix 5500-2. Winix owners in an r/goldenretrievers thread report good results with the brand, and a published dog guide picks the 5530 for its carbon stage and washable pre-filter.",
      loves: [
        "A washable fine-mesh pre-filter, per the listing; a published guide notes the maker's advice to rinse it every 14 days.",
        "A carbon filter aimed at pet and cooking odors, per the listing.",
        "Winix owners in an r/goldenretrievers thread say it works and that guests do not smell the dog.",
      ],
      complaints: [
        "It includes Winix PlasmaWave, an ionizer; a published review suggests leaving it off.",
        "One Winix owner says their unit got noisier over time on sleep mode (model not named).",
        "Filters are model-specific, so price replacements before you buy.",
      ],
      coatFit:
        "A good fit when wet-dog or dog-bed smell is the main complaint. During heavy shedding, rinse the pre-filter more often than the 14-day schedule.",
      evidence:
        "Moderate for the brand, thin for this model: Golden owners in a thread praise Winix units of other or unnamed models, and published guides cover the 5530 itself.",
    },
    {
      id: "blueair-211i-max",
      pill: "Blueair 211i Max",
      badge: "Big rooms",
      asin: "B0BN2MGV5H",
      listingTitle: "BLUEAIR Air Purifiers for Home Large Room up to 3,235 Ft², Blue 211i Max",
      displayName: "Blueair Blue Pure 211i Max air purifier",
      specNote: "large-room purifier, 674 sq ft in 12.5 minutes per the listing, 360-degree intake, washable fabric pre-filter",
      verdict:
        "The big-room pick. A published guide calls it the choice for double-coated dogs in large or open spaces, because the fabric pre-filter wraps the whole unit and spreads hair over a large area.",
      loves: [
        "A washable pre-filter and 360-degree intake, per the listing.",
        "Sized for large living rooms and open floor plans, per the listing.",
        "Named for heavy shedders in big rooms by a published pet guide.",
      ],
      complaints: [
        "Larger than the mid-size picks, so it takes more floor space.",
        "Overkill for a small bedroom.",
        "We found no detailed Golden-owner reports on this model in owner threads.",
      ],
      coatFit:
        "For an open-plan home where a Golden roams the whole main floor. The wraparound pre-filter suits blowout season; brush or vacuum it off between washes.",
      evidence:
        "Thin for owners: based on published roundups and maker specs, not Golden-owner threads.",
    },
  ],
  faqs: [
    {
      question: "Will an air purifier stop Golden hair on the floor?",
      answer:
        "No. Shed hair is heavy and mostly settles before a purifier can pull it in. A purifier helps with dander, fine floating hair, and dog smell. Keep up with brushing and vacuuming for the hair you can see.",
    },
    {
      question: "Does an air purifier help with a dog allergy?",
      answer:
        "It can reduce dander in the air, but no Golden is hypoallergenic, and a purifier is not a treatment. If someone in your home has allergies, talk with their doctor, and see our article on whether Goldens are hypoallergenic.",
    },
    {
      question: "How often should I clean the pre-filter with a Golden?",
      answer:
        "More often than the manual says during shedding season. Published guides note a heavy shedder can cover a pre-filter in days, and one guide cites a maker's 14-day rinse schedule as a starting point.",
    },
    {
      question: "What size purifier do I need?",
      answer:
        "Match the room size the maker gives at about 4.8 air changes an hour to the room your Golden uses most. The much larger one-hour coverage figure on listings means fewer air changes.",
    },
  ],
  sources: [
    { label: "r/goldenretrievers: Air purifier recommendations from Golden owners", href: "https://www.reddit.com/r/goldenretrievers/comments/1na8ash/air_purifier/" },
    { label: "PureAirScout: Best air purifiers for dogs", href: "https://www.pureairscout.com/best/best-air-purifiers-for-dogs" },
    { label: "Air Purifiers Guide: Best air purifier for pet hair", href: "https://airpurifiersguide.com/best-air-purifier-for-pet-hair/" },
    { label: "Clean Air Guides: Best air purifier for pets", href: "https://cleanairguides.com/best-air-purifier-for-pets/" },
    { label: "Good Housekeeping: Best air purifiers for pets", href: "https://www.goodhousekeeping.com/what-to-buy/home-products/g74180857/best-air-purifier-for-pets/" },
    { label: "Indoor Air Review: Coway AP-1512HH Mighty review", href: "https://indoorairreview.com/articles/coway-ap-1512hh-mighty-review" },
    { label: "Pickmetric: Winix 5530 review", href: "https://pickmetric.app/air-purifiers/winix-5530/" },
    { label: "Smart Home Compared: Levoit Vital Pet Pro vs Winix 5530", href: "https://smarthomecompared.com/air-purifiers/levoit-vital-pet-pro-vs-winix-5530" },
  ],
  libraryLinks: ["do-goldens-shed", "shedding-season", "are-goldens-hypoallergenic", "grooming-and-shedding", "do-goldens-smell"],
  relatedGuides: ["best-vacuums", "best-brushes"],
  extraLinks: [{ label: "Our vacuum guide for the hair that reaches the floor", href: "/gear/best-vacuums-for-golden-retriever-hair" }],
};
