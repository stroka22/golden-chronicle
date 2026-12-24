/**
 * "Golden Owner Consensus" guide: car and SUV dog ramps for Goldens.
 * Synthesized in our own words from owner threads, a published ramp guide, and maker
 * specs. Not lab testing. No prices, star ratings, or unverified ASINs.
 */

import type { ConsensusGuide } from "./owner-consensus-types";
import { consensusMethod } from "./owner-consensus-shared";

export const rampGuidePath = "/gear/best-dog-ramps-for-golden-retrievers" as const;
export const rampGuideTitle = "Best Dog Ramps for Golden Retrievers: Cars & SUVs (Owner Consensus)";
export const rampGuideDescription =
  "What Golden owners say about car and SUV dog ramps for a 60 to 80+ lb dog: length and incline, slippery surfaces, wobble, and dogs who refuse to use one. Synthesized from owner threads, a published ramp guide, and maker specs, not lab testing. No prices.";
export const rampGuideResearched = "2026-12-15";

export const rampGuide: ConsensusGuide = {
  slug: "best-dog-ramps-for-golden-retrievers",
  path: rampGuidePath,
  heroImage: {
    src: "/images/articles/senior-golden-retriever-walking-up-car-ramp.webp",
    alt: "A senior Golden Retriever walking up a carpeted folding ramp into the open back of an SUV on an autumn day",
    caption: "A senior Golden using a ramp into an SUV.",
  },
  title: rampGuideTitle,
  shortTitle: "Dog ramps for cars & SUVs",
  description: rampGuideDescription,
  kicker: "Golden Owner Consensus",
  researched: rampGuideResearched,
  researchedLabel: "Dec 15, 2026",
  intro: [
    "Lifting a 70 or 80 lb Golden into an SUV is hard on your back, and jumping in and out is hard on a senior dog's hips, elbows, and knees. That is when owners start shopping for a ramp, often after a vet suggests one.",
    "The threads we read agree on one surprise: the hard part is rarely the weight limit. It is getting a ramp long enough for a gentle climb, with a surface your dog trusts, and then teaching a cautious Golden to walk on it.",
  ],
  picksCountWord: "four",
  methodParagraphs: consensusMethod(
    "r/goldenretrievers, a Golden Retriever forum, and a published guide to ramp length and incline",
    "Owners talk about ramps as a category more than about single models, and several say their Golden never accepted any ramp.",
  ),
  preBuy: {
    heading: "Measure before you buy",
    body: "Measure from the ground to the cargo floor or seat your dog will actually step onto. A published ramp guide we read sets 25 degrees or less as the target for a senior dog and says that takes a ramp about 2.4 times that height: roughly 72 inches for a 30-inch cargo floor, and about 87 inches for 36 inches. A shorter ramp on a tall SUV makes a steep climb, and owners say steep is where dogs balk.",
    links: [
      { label: "Helping a senior into the car", href: "/library/senior-car-and-stairs" },
      { label: "Arthritis in the Golden library", href: "/library/arthritis" },
    ],
  },
  themesHeading: "What owners keep saying",
  themes: [
    {
      heading: "Many Goldens refuse the ramp at first",
      body: "In an r/goldenretrievers thread about a ramp for an 85 lb senior, one owner says their Golden was terrified of a new ramp and would not climb it even for steak, so they went back to lifting him. Another owner in a separate thread says they tried ramps with four Goldens without success. Plan on training it on the ground first, with a leash and treats, before it ever touches the car.",
    },
    {
      heading: "Grip decides whether a dog trusts it",
      body: "The complaint that comes up most is slipping. Owners describe sandpaper-style and artificial-grass surfaces as slippery for some dogs, and one says the worst ramp they owned was lightweight metal with a slippery non-slip coating. Fixes owners describe include gluing a rubber mat or an old piece of carpet to the surface.",
    },
    {
      heading: "Heavy and solid beats light and wobbly",
      body: "One owner says the only ramp their last old Golden would use was a heavy, rubbery one that folded in half. A Golden forum member says many ramps look narrow and wobbly, and others there praise wide ramps with raised edges. The trade-off is that a sturdier ramp is heavier for you to lift into the car every trip.",
    },
    {
      heading: "Length matters more than the weight limit",
      body: "Every pick here is rated by its maker well above a Golden's weight. What changes the climb is length against your vehicle's height, which is why owners of tall SUVs and trucks lean toward long or telescoping ramps.",
    },
    {
      heading: "Some owners switch to steps or the back seat",
      body: "Several owners in the Golden forum and on Reddit say their dog does better with steps than a ramp, or loads through the back seat where the drop is smaller. If your Golden is confident on stairs and the vet agrees, steps can be a fair alternative; a dog with sore hips may still do better on a gentle ramp.",
    },
  ],
  picks: [
    {
      id: "happy-ride-xl",
      pill: "PetSafe Telescoping XL",
      badge: "For tall SUVs and trucks",
      asin: "B0016HPTFW",
      listingTitle: "PetSafe Happy Ride Telescoping Dog Ramp, Extra Long",
      displayName: "PetSafe Happy Ride Telescoping Dog Ramp, Extra Long",
      specNote: "telescoping ramp that extends from 47 to 87 inches, 20 inches wide, about 18 lb, for dogs up to 300 lb, per the listing",
      verdict:
        "The long, telescoping option for tall vehicles. A Golden forum member says they used a Happy Ride telescoping ramp for their last Golden and found it strong enough to hold them, too.",
      loves: [
        "Extends to 87 inches, per the listing, which a published ramp guide matches to cargo floors around 36 inches.",
        "Side rails, rubber feet, and a high-traction surface, per the listing.",
        "Slides shorter and latches for storage, per the listing.",
      ],
      complaints: [
        "About 18 lb per the listing, so it is a real lift for one person on every trip.",
        "Fully collapsed it is still long, so measure your cargo area before you buy.",
        "Owners in threads say any ramp can feel slick to a slow, hesitant dog; test the surface with yours.",
      ],
      coatFit:
        "For a 70 to 80+ lb Golden going into a tall SUV or truck, length is the point: extend it fully for a gentler climb. A leash at the dog's side on the first trips helps a big dog stay centered between the rails.",
      evidence:
        "Moderate: a Golden forum member recommends the telescoping Happy Ride for a large Golden, and a published ramp guide lists this extra-long model, but we found few detailed Golden reports on this exact length.",
    },
    {
      id: "weathertech-petramp",
      pill: "WeatherTech PetRamp",
      badge: "Most-named by Golden owners",
      asin: "B07JLRF5ZW",
      listingTitle:
        "WeatherTech PetRamp - Non-Slip, Portable Dog Ramp for Large Dogs to 300 Pounds, 67\" x 15\" - Traction Grip Ramp, Easy Access for Pets to Car, SUV, Truck, Bed, Couch & Other Home Areas",
      displayName: "WeatherTech PetRamp folding dog ramp",
      specNote: "folding resin ramp, 67 inches long and 15 inches wide, about 16 lb, for pets up to 300 lb, per the listing",
      verdict:
        "The ramp Golden owners name most often in the threads we read. Owners describe it as sturdy and wide with raised edges, and one uses it to load two Goldens into a lifted pickup.",
      loves: [
        "A Golden forum member calls it sturdy, wide, and easy to fold, with raised edges.",
        "An r/goldenretrievers owner uses it for two Goldens and a lifted truck.",
        "Folds to about 33.5 inches with built-in handles, and has rubber feet on both ends, per the listing.",
      ],
      complaints: [
        "At 67 inches it is shorter than a telescoping XL ramp, so the climb is steeper into a tall vehicle.",
        "The storage bag is sold separately, per the listing.",
        "About 16 lb per the listing, which is still a lift for some owners.",
      ],
      coatFit:
        "A good match for a mid-height SUV and a confident Golden. If your dog is a senior or already hesitates, measure your load height and check that 67 inches gives a gentle enough climb.",
      evidence:
        "Moderate: named by owners in a Golden forum thread and two r/goldenretrievers threads. Little on how it suits a very stiff senior.",
    },
    {
      id: "gen7pets-natural-step",
      pill: "Gen7Pets Natural Step",
      badge: "Turf surface",
      asin: "B00IAX85QU",
      listingTitle: "Gen7Pets Natural Step Ramp for Vehicles, 72 Inch",
      displayName: "Gen7Pets Natural-Step 72-inch ramp for vehicles",
      specNote: "folding 72-inch ramp with a 16-inch poly-grass walking path, a safety tether, for dogs up to 250 lb, per the listing",
      verdict:
        "A 72-inch folding ramp with a grass-like surface and a tether that clips to the cargo area. A published ramp guide matches 72 inches to most SUV cargo floors around 30 inches.",
      loves: [
        "A 16-inch-wide walking path, per the listing.",
        "Rubber grippers on both ends and a safety tether latch, per the listing.",
        "72 inches long, which a published guide treats as the usual SUV length for a gentle climb.",
      ],
      complaints: [
        "Some Golden owners describe artificial-grass ramps as slippery for their dogs.",
        "It does not telescope, so you cannot shorten it for a lower car.",
        "When we checked, the listing said it usually ships in one to three weeks.",
      ],
      coatFit:
        "The turf surface gives paws something to grip, but long feathering between a Golden's toes can still slide, so keep the paw fur trimmed. Walk it flat on the ground with treats before you raise it to the car.",
      evidence:
        "Thin: listed in a published ramp guide and backed by maker specs. Owner comments on turf surfaces are mixed, and we found no detailed Golden reports on this model.",
    },
    {
      id: "happy-ride-folding",
      pill: "PetSafe Folding",
      badge: "Lighter carry",
      asin: "B0016HNU12",
      listingTitle: "PetSafe Happy Ride Folding Dog Ramp",
      displayName: "PetSafe Happy Ride Folding Dog Ramp",
      specNote: "62-inch folding ramp, 16 inches wide, about 10 lb, for dogs up to 150 lb, per the listing",
      verdict:
        "The lightest pick here, for lower cars and owners who cannot haul a heavy ramp. It is shorter, so it suits a car or low SUV better than a tall truck.",
      loves: [
        "About 10 lb per the listing, the lightest of these four.",
        "High-traction treads, side rails, and rubber feet, per the listing.",
        "Folds in half and latches, per the listing.",
      ],
      complaints: [
        "At 62 inches it makes a steeper climb than the longer picks; by the 2.4-times rule, it fits a load height of about 26 inches or less.",
        "Rated to 150 lb per the listing: plenty for one Golden, less margin than the heavier ramps.",
        "Owners who prefer heavy, solid ramps say light ones can feel less steady to a nervous dog.",
      ],
      coatFit:
        "Best for a younger or lighter Golden, or a lower car. For a heavy senior going into a tall SUV, the longer ramps above make a gentler climb.",
      evidence:
        "Thin: maker specs only, plus owner comments about light versus heavy ramps in general. We found no detailed Golden reports on this model.",
    },
  ],
  faqs: [
    {
      question: "How long should a dog ramp be for an SUV?",
      answer:
        "Measure your load height first. A published ramp guide we read targets a climb of 25 degrees or less for a senior dog, which takes a ramp about 2.4 times the height: about 72 inches for a 30-inch cargo floor and about 87 inches for 36 inches.",
    },
    {
      question: "My Golden will not walk on the ramp. What do owners do?",
      answer:
        "Start with the ramp flat on the ground, on a leash, with treats, and raise it a little at a time over several sessions. Owners also add grip, such as a rubber mat or carpet. Some Goldens never accept a ramp, and those owners switch to steps, the back seat, or a lift harness.",
    },
    {
      question: "Is a ramp or steps better for a senior Golden?",
      answer:
        "Owners are split. Some say their dog prefers steps; others say a dog with sore joints manages a gentle ramp better. Ask your vet which suits your dog's hips, elbows, and knees, and see our article on helping a senior into the car.",
    },
    {
      question: "How much weight does a ramp need to hold for a Golden?",
      answer:
        "Every pick here is rated by its maker for 150 lb or more, well above most adult Goldens. Length, width, and grip matter more for a big dog than the weight limit.",
    },
  ],
  sources: [
    { label: "r/goldenretrievers: Reliable ramp for an 85 lb senior Golden, car and bed", href: "https://www.reddit.com/r/goldenretrievers/comments/1h7iunf/im_looking_for_a_reliable_dog_ramp_for_my_senior/" },
    { label: "r/goldenretrievers: Dog ramp for a 12-year-old, 75 lb Golden", href: "https://www.reddit.com/r/goldenretrievers/comments/18x3b5q/dog_ramp" },
    { label: "r/goldenretrievers: Suggestions on SUV ramps for my Golden", href: "https://www.reddit.com/r/goldenretrievers/comments/13m6ld2/suggestions_on_suv_ramps_for_my_golden/" },
    { label: "Golden Retriever Dog Forums: Best dog ramp for large Goldens and SUVs?", href: "https://www.goldenretrieverforum.com/threads/what-is-the-best-dog-ramp-for-large-goldens-and-suvs.525262/" },
    { label: "Wagisk: Best dog ramps for large dogs, by vehicle height", href: "https://wagisk.com/blogs/in-home-senior-pet-comfort/best-dog-ramps-large-dogs" },
  ],
  libraryLinks: ["senior-car-and-stairs", "arthritis", "hip-dysplasia", "elbow-dysplasia", "cruciate-ligament", "senior-golden-care"],
  relatedGuides: ["best-harnesses", "best-dog-beds"],
  extraLinks: [
    { label: "Our car seat cover and CPS-certified harness guide", href: "/gear/best-car-seat-covers-and-harnesses-for-golden-retrievers" },
  ],
};
