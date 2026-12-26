/**
 * "Golden Owner Consensus" guide: dog life jackets for 60 to 80+ lb Golden Retrievers.
 * Synthesized in our own words from owner threads, water-safety experts, BoatUS
 * Foundation findings, and maker specs. Not lab testing. No prices, star ratings, or unverified ASINs.
 */

import type { ConsensusGuide } from "./owner-consensus-types";
import { consensusMethod } from "./owner-consensus-shared";

export const lifeJacketGuidePath = "/gear/best-dog-life-jackets-for-golden-retrievers" as const;
export const lifeJacketGuideTitle = "Best Dog Life Jackets for Golden Retrievers (Owner Consensus)";
export const lifeJacketGuideDescription =
  "What Golden owners and water-safety experts say about dog life jackets for boats, lakes, and surf: chest-girth sizing, rescue handles that hold 75+ lbs, chin floats, and double-coat chafing. Synthesized from owner threads, BoatUS findings, and maker specs, not lab testing. No prices.";
export const lifeJacketGuideResearched = "2026-12-18";

export const lifeJacketGuide: ConsensusGuide = {
  slug: "best-dog-life-jackets-for-golden-retrievers",
  path: lifeJacketGuidePath,
  heroImage: {
    src: "/images/articles/golden-retriever-wearing-orange-life-jacket-dock.webp",
    alt: "A Golden Retriever standing on a wooden dock wearing a bright orange life jacket, a calm lake and pine forest behind",
    caption: "A Golden in an orange life jacket on a dock.",
  },
  title: lifeJacketGuideTitle,
  shortTitle: "Dog life jackets",
  description: lifeJacketGuideDescription,
  kicker: "Golden Owner Consensus",
  researched: lifeJacketGuideResearched,
  researchedLabel: "Dec 18, 2026",
  intro: [
    "Goldens are natural swimmers, which is exactly why owners get caught off guard: a confident retriever will chase a ball too far into cold lake water, tire out in ocean surf, or jump off a boat with no easy way to haul a soaked 75-pound dog back over the gunwale.",
    "There is no US Coast Guard certification for dog life jackets, so fit and handle strength matter more than marketing labels. Owners and water-safety guides keep coming back to four vests—each built for a slightly different kind of Golden swimmer.",
  ],
  picksCountWord: "four",
  methodParagraphs: consensusMethod(
    "r/goldenretrievers and r/dogs life-jacket threads, BoatUS Foundation findings, published water-safety guides, and maker specs",
    "Ruffwear and Outward Hound draw by far the most Golden-owner discussion; Kurgo and Hurtta show up more often in active-boating and published expert roundups.",
  ),
  preBuy: {
    heading: "Measure chest girth, not just weight",
    body: "Unlike human life jackets, dog PFDs are not regulated or certified by the US Coast Guard. Measure the widest part of your Golden's ribcage just behind the front legs before ordering, and test the vest in calm shallow water first so you can confirm the belly straps do not pinch or slip when you lift by the handle.",
    links: [
      { label: "Dog life jackets in the Golden library", href: "/library/life-jackets" },
      { label: "Swimming safety for Goldens", href: "/library/swimming-safety" },
    ],
  },
  themesHeading: "What owners keep saying",
  themes: [
    {
      heading: "The handle is half the reason you buy one",
      body: "Even strong-swimming Goldens cannot climb a steep boat ladder or paddleboard on their own. Owners say a reinforced top handle—or two handles on a 75+ lb dog—turns a frantic scramble into a controlled lift.",
    },
    {
      heading: "A wet Golden weighs more than you think",
      body: "A waterlogged double coat adds real drag and weight when you haul a dog out of the water. Thin webbing straps can dig into the belly or twist if the vest is too loose.",
    },
    {
      heading: "Do not block the front shoulders",
      body: "Goldens swim hard with their front legs. Bulky vests that rub behind the elbows cause raw armpits on long beach days, which is why owners favor cut-back shoulder panels and smooth neoprene belly pads.",
    },
    {
      heading: "Rinse salt, sand, and pond water right away",
      body: "Sand trapped under belly straps acts like sandpaper on a Golden's skin, and wet vests left on after swimming can trigger hot spots underneath a dense double coat.",
    },
  ],
  picks: [
    {
      id: "ruffwear-float-coat",
      pill: "Ruffwear Float Coat",
      badge: "Most recommended",
      asin: "B0DNL4QB35",
      listingTitle:
        "Ruffwear, Float Coat Dog Life Jacket, Swim Vest, Deep Blue, Large | Premium Buoyancy, Lift Handle, Secure Fit & Reflective Trim, Adjustable Flotation for Swimming, Boating, & Outdoor Adventures",
      displayName: "Ruffwear Float Coat dog life jacket, Large",
      specNote:
        "Large swim vest with strategic foam panels, telescoping neck closure, reinforced lift handle, reflective trim, and hidden leash clip, per the listing",
      verdict:
        "The vest Golden owners and water-safety roundups recommend most often when you boat or swim regularly and want balanced buoyancy with a rock-solid lift handle.",
      loves: [
        "Most frequently recommended dog life jacket across r/goldenretrievers, r/dogs, and BoatUS Foundation testing.",
        "Streamlined foam panels support a natural horizontal swim posture without blocking a Golden's front-leg stroke, per published guides and the listing.",
        "Reinforced, low-profile lift handle and tucked-away leash D-ring hold up well to hauling a wet 70+ lb dog back onto a boat or dock.",
      ],
      complaints: [
        "Highest upfront cost of the four vests here, which owners say is overkill for one casual pool day a year.",
        "No dedicated front chin float, so anxious beginners or dogs who tire completely may not get extra head-up lift.",
        "Sizing sits right on the Large/XL line for very barrel-chested 85+ lb males—measure girth carefully.",
      ],
      coatFit:
        "The telescoping neck closure adjusts cleanly over a thick Golden ruff without pinching skin, and the cut-back armholes leave plenty of room for feathered legs. Pull it off soon after leaving the water so trapped moisture does not irritate the coat.",
      evidence:
        "Strong: repeated first-hand praise in r/goldenretrievers and r/dogs, top pick in Good Housekeeping and Business Insider, and strong BoatUS Foundation results.",
    },
    {
      id: "outward-hound-granby",
      pill: "Outward Hound Granby",
      badge: "Chin float + value",
      asin: "B0081XIK4Q",
      listingTitle:
        "Outward Hound Granby Splash Dog Life Jacket, Life Vest, Orange, Large | Max Buoyancy, Adjustable Fit, Head/Neck Support, Rescue Handle, Reflective, Swimming & Boating, Large Dogs (28–32\" Girth)",
      displayName: "Outward Hound Granby Splash dog life jacket, Large",
      specNote:
        "Large ripstop life vest for 28 to 32 inch chest girth with front chin float, dual rescue handles, belly straps, and reflective trim, per the listing",
      verdict:
        "The budget-friendly vest owners buy for growing puppies, occasional lake trips, or Goldens who benefit from a front chin float to keep their nose high.",
      loves: [
        "Front float panel helps support the head and neck in choppy water, per the listing.",
        "Bright orange ripstop shell with reflective trim makes a Golden easy to spot in waves or dusk light.",
        "Dual top rescue handles on the Large size give two handholds when lifting a heavy dog into a boat.",
      ],
      complaints: [
        "Bulkier foam feel than Ruffwear or Hurtta, which can feel stiff on long shoreline romps.",
        "Large caps at a 32-inch chest girth—broad-chested adult male Goldens often need XL instead.",
        "Velcro and strap ends collect burrs, sand, and Golden hair if not rinsed and closed after use.",
      ],
      coatFit:
        "Close the belly hook-and-loop carefully so long chest feathering does not get caught when strapping up. Good for occasional boating and cautious swimmers; check under the front straps for sand rubbing on beach trips.",
      evidence:
        "Strong: widely used by Golden owners for first vests and occasional boating, and covered in BoatUS Foundation testing.",
    },
    {
      id: "kurgo-surf-n-turf",
      pill: "Kurgo Surf n' Turf",
      badge: "Athletic fit",
      asin: "B0888TTSHF",
      listingTitle:
        "Kurgo Surf n' Turf Life Jacket, Chili Red, Large | Life Vest for Active Water Dogs, 2 Control Handles, 3 Adjustment Points, Reflective Trim, Leash Attachment, Machine Washable",
      displayName: "Kurgo Surf n' Turf dog life jacket, Large",
      specNote:
        "Large ripstop and neoprene-lined vest for 30 to 37 inch chest girth with two transverse control handles, metal D-ring, and machine-washable shell, per the listing",
      verdict:
        "A durable, athletic-cut vest with two perpendicular grab handles and a generous Large girth range (30 to 37 inches) that fits broader adult Goldens cleanly.",
      loves: [
        "Named best for large dogs in Business Insider's water-safety roundup, with two perpendicular handles that make two-handed boat lifts easier.",
        "Large fits a 30 to 37 inch chest girth—a sweet spot for full-grown 65 to 85 lb Goldens, per the listing.",
        "Rugged ripstop shell with neoprene liner is machine washable and includes a metal leash D-ring, per the listing.",
      ],
      complaints: [
        "No front chin float, because the cut prioritizes swimming mobility over passive head support.",
        "Heavier ripstop and neoprene feel warmer on land than ultra-light vests on hot summer afternoons.",
        "Fewer Golden-specific owner threads than Ruffwear or Outward Hound.",
      ],
      coatFit:
        "The neoprene liner sits smoothly against a Golden's chest and belly without harsh strap edges, and the wide Large girth range leaves room for a full winter or summer double coat. Machine-washing clears lake smell easily.",
      evidence:
        "Moderate: named top large-dog pick in Business Insider and included in BoatUS Foundation findings, with lighter r/goldenretrievers thread volume.",
    },
    {
      id: "hurtta-life-savior",
      pill: "Hurtta Life Savior ECO",
      badge: "Lightweight swim",
      asin: "B0BS1MM9SW",
      listingTitle: "Hurtta Life Savior, Peacock, 65-80 lbs",
      displayName: "Hurtta Life Savior ECO dog life jacket, 60–80 lb",
      specNote:
        "60 to 80 lb lightweight vest with flexible flotation foam, adjustable chest section, sturdy handle, and leash ring, per the listing",
      verdict:
        "A flexible, lightweight European-designed vest for strong-swimming Goldens who spend hours in the water or hate bulky, rigid flotation panels.",
      loves: [
        "Softer, more flexible flotation foam conforms to a dog's ribcage without restricting natural swimming motion, per the listing.",
        "Adjustable chest section lets you dial in a snug fit on both leaner field Goldens and stockier show-line builds, per the listing.",
        "Lightweight cut with a sturdy top handle and leash ring makes it comfortable for all-day lake and paddleboard trips.",
      ],
      complaints: [
        "Sized by weight bands (60 to 80 lb here); 85+ lb Goldens will outgrow this size band.",
        "No chin float, and less structured bulk than traditional boating vests.",
        "Less widely discussed in US Golden forums than Ruffwear, and stock fluctuates by color.",
      ],
      coatFit:
        "Flexible panels and a low-bulk profile keep a double-coated Golden cooler on the dock between swims and prevent stiff foam edges from digging into feathered shoulders.",
      evidence:
        "Moderate: well-regarded in active-dog and European water-gear discussions and maker specs, with thinner US Golden-owner thread volume than Ruffwear.",
    },
  ],
  faqs: [
    {
      question: "Do Golden Retrievers really need a life jacket if they can swim?",
      answer:
        "Yes—especially on boats, paddleboards, cold lakes, rivers with current, or ocean surf. Strong swimmers still fatigue when they chase toys too far out, and a life jacket gives you high visibility plus a handle to lift a wet 75-pound dog back aboard.",
    },
    {
      question: "What size life jacket fits most adult Golden Retrievers?",
      answer:
        "Most adult Goldens wear a Large, but always measure chest girth at the widest part of the ribcage just behind the front legs. A 31-inch girth fits Large in almost every brand, while broad-chested 80+ lb males at 33 to 36 inches may need XL in Outward Hound or Large in Kurgo.",
    },
    {
      question: "Are dog life jackets US Coast Guard approved?",
      answer:
        "No. The US Coast Guard does not regulate or certify pet life jackets, and there is no mandatory buoyancy standard. Test any new vest in calm, shallow water first to check fit, buoyancy, and handle security.",
    },
    {
      question: "How long can a Golden wear a wet life jacket?",
      answer:
        "Take the vest off as soon as you are done in the water. Leaving wet foam and straps strapped tightly over a Golden's dense double coat traps moisture and sand against the skin, which is a fast track to chafing and hot spots.",
    },
  ],
  sources: [
    { label: "r/goldenretrievers: Life Jacket Recs", href: "https://www.reddit.com/r/goldenretrievers/comments/1l6bj38/life_jacket_recs/" },
    { label: "r/dogs: Lifejacket recommendations for a deep-chested dog", href: "https://www.reddit.com/r/dogs/comments/1l9og6x/lifejacket_recommendations_for_dog_with_a_deep/" },
    { label: "r/dogs: What should I look for when buying a dog life jacket?", href: "https://www.reddit.com/r/dogs/comments/1sldcxn/what_should_i_look_for_when_buying_a_dog_life/" },
    { label: "BoatUS Foundation: The Battle of the Doggie Life Jackets", href: "https://www.boatus.org/findings/59" },
    { label: "Business Insider: Best dog life jackets, with canine water safety experts", href: "https://www.businessinsider.com/guides/pets/best-dog-life-jacket" },
    { label: "Good Housekeeping: 6 Best Dog Life Jackets", href: "https://www.goodhousekeeping.com/life/pets/g60871289/best-dog-life-jackets/" },
  ],
  libraryLinks: ["life-jackets", "swimming-safety", "swimming-lessons", "do-goldens-like-water", "when-puppies-can-swim"],
  relatedGuides: ["best-harnesses"],
  extraLinks: [{ label: "Travel and outdoor gear on our Amazon picks page", href: "/gear/amazon-picks#amazon-travel" }],
};
