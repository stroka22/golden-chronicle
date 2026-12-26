/**
 * "Golden Owner Consensus" guide: lift harnesses, support slings, and rear-leg wheelchairs for senior Golden Retrievers.
 * Synthesized in our own words from owner threads, mobility-aid roundups, and maker specs.
 * Not lab testing. No prices, star ratings, or unverified ASINs.
 */

import type { ConsensusGuide } from "./owner-consensus-types";
import { consensusMethod } from "./owner-consensus-shared";

export const mobilityGuidePath = "/gear/best-dog-lift-harnesses-and-slings-for-golden-retrievers" as const;
export const mobilityGuideTitle = "Best Dog Lift Harnesses and Slings for Senior Golden Retrievers (Owner Consensus)";
export const mobilityGuideDescription =
  "What Golden owners say about lift harnesses, rear support slings, and wheelchairs for aging or recovering Goldens: full-body vs rear support, weight-based sizing, male cutouts, back strain for owners, and icy winter steps. Synthesized from owner threads, mobility roundups, and maker specs, not lab testing. No prices.";
export const mobilityGuideResearched = "2026-12-22";

export const mobilityGuide: ConsensusGuide = {
  slug: "best-dog-lift-harnesses-and-slings-for-golden-retrievers",
  path: mobilityGuidePath,
  heroImage: {
    src: "/images/articles/senior-golden-retriever-supported-by-lift-harness.webp",
    alt: "A senior Golden Retriever walking across a lawn while an owner supports its hindquarters with a blue lift harness and sling",
    caption: "A senior Golden supported by a lift harness.",
  },
  title: mobilityGuideTitle,
  shortTitle: "Lift harnesses and slings",
  description: mobilityGuideDescription,
  kicker: "Golden Owner Consensus",
  researched: mobilityGuideResearched,
  researchedLabel: "Dec 22, 2026",
  intro: [
    "Many Goldens slow down in their senior years, and weak back legs can turn stairs, the car, or a slippery winter porch into a daily struggle. Lifting a 65 to 85 pound dog by hand is hard on the owner's back, which is why owners of aging Goldens look for lift harnesses and support slings.",
    "Owners and mobility roundups tend to split these aids into full-body lift harnesses, rear-end support slings, and wheelchairs for dogs that can no longer use their back legs. The four picks here cover those styles, with sizing notes for 60 to 80+ lb Goldens.",
  ],
  picksCountWord: "four",
  methodParagraphs: consensusMethod(
    "r/goldenretrievers posts about Help 'Em Up harnesses, published senior-dog lift harness roundups, maker sizing pages, and Amazon listing specs",
    "Help 'Em Up and GingerLead are the names that come up most in senior-dog mobility discussions; wheelchairs are a more specialized choice that owners usually make with veterinary guidance.",
  ),
  preBuy: {
    heading: "Talk with your veterinarian before choosing a mobility aid",
    body: "Weak back legs can come from arthritis, a cruciate ligament injury, spine problems, or other conditions, and the right support depends on the cause. Ask your veterinarian or a canine rehabilitation professional which style fits your dog, how long it should be worn, and how to lift without hurting yourself. Measure your Golden as each maker directs, because sizing differs by weight, chest, and sex.",
    links: [
      { label: "Senior Goldens: cars and stairs", href: "/library/senior-car-and-stairs" },
      { label: "Signs of pain in Goldens", href: "/library/pain-signs" },
    ],
  },
  themesHeading: "What owners keep saying",
  themes: [
    {
      heading: "Full-body support vs rear-end slings",
      body: "Full-body lift harnesses support the chest and hips and can stay on for longer periods, which owners like for dogs who need help several times a day. Rear slings are simpler and quicker for helping a dog stand, go outside, or climb a step, but they only support the back end.",
    },
    {
      heading: "Protect the owner's back",
      body: "Owners of big Goldens say handles and shoulder straps make a real difference, because bending over to hold up a heavy dog several times a day strains the back. Mobility guides suggest lifting with your legs and keeping the dog close to your body.",
    },
    {
      heading: "Sizing and male dogs",
      body: "Sizing is where owners get confused. Some harnesses are sized by weight, and some slings come in male or unisex versions with a cutout. Owners recommend measuring and contacting the maker if the size chart is unclear.",
    },
    {
      heading: "Winter makes weak legs worse",
      body: "Ice, snow, and wet steps make slipping more likely for a senior Golden. Owners pair mobility aids with rugs or runners on slick floors, good traction outside, and shorter, more frequent potty trips.",
    },
  ],
  picks: [
    {
      id: "help-em-up-medium",
      pill: "Help 'Em Up Medium",
      badge: "Full-body lift",
      asin: "B0DK81SCG5",
      listingTitle: "Help 'Em Up® Dog Lift Harness, Full Support, Medium Conventional (45-80lbs)",
      displayName: "Help 'Em Up full support lift harness, Medium Conventional",
      specNote:
        "Full-body lift harness with front and rear sections and handles, Medium size for dogs 45 to 80 lb, with cushioned, breathable padding, per the listing",
      verdict:
        "The full-body lift harness Golden owners mention most, in the Medium size that covers many 60 to 80 lb Goldens.",
      loves: [
        "Full-body support with front and hip sections, so you can help the front, the back, or both.",
        "Cushioned, breathable padding, per the listing.",
        "Made to help dogs up and down stairs, on walks, and at potty time, per the listing.",
      ],
      complaints: [
        "Costs more than simple rear slings, a point owners raise when comparing options.",
        "Medium tops out at 80 lb, so heavier males may need Large.",
        "More straps to fit and adjust than a simple sling.",
      ],
      coatFit:
        "Padded panels sit over a Golden's coat; check under the straps for rubbing, and brush out shed hair caught in hook-and-loop closures.",
      evidence:
        "Strong: recommended in published senior-dog lift harness roundups and shared by Golden owners whose veterinarians suggested it.",
    },
    {
      id: "help-em-up-large",
      pill: "Help 'Em Up Large",
      badge: "Full-body, bigger males",
      asin: "B0DK7Z6VBN",
      listingTitle: "Help 'Em Up® Dog Lift Harness, Full Support, Large Conventional (80-125lbs)",
      displayName: "Help 'Em Up full support lift harness, Large Conventional",
      specNote:
        "Full-body lift harness with front and rear support, Large Conventional size for dogs 80 to 125 lb, per the listing",
      verdict:
        "The same full-body harness in Large, for bigger male Goldens and heavy-boned dogs over about 80 lb.",
      loves: [
        "Large size covers 80 to 125 lb, per the listing.",
        "Full-body support designed to spread the dog's weight, per the listing.",
        "Conventional style suits female dogs and most male dogs, per the listing.",
      ],
      complaints: [
        "Too big for most Goldens under 80 lb.",
        "Bulkier to store and wash than a rear sling.",
        "The maker notes a U-band style for some male dogs, so check the style guidance.",
      ],
      coatFit:
        "Gives room for a thick Golden coat on a big frame; recheck the fit if your senior dog loses muscle in the hind legs.",
      evidence:
        "Strong: same widely recommended harness as the Medium, sized for heavier dogs.",
    },
    {
      id: "gingerlead-mlg-unisex",
      pill: "GingerLead M/LG unisex",
      badge: "Rear support sling",
      asin: "B00GPYFA50",
      listingTitle: "K9 Sling Hind Leg Support, M/LG Unisex with Cutout, Made in USA",
      displayName: "GingerLead K9 support sling, Medium/Large unisex with cutout",
      specNote:
        "Padded rear-end support sling with a male cutout, integrated leash, and stay-on straps; typically fits female dogs over 45 lb and male dogs over 60 lb, per the listing",
      verdict:
        "A padded rear-end sling for helping a Golden stand and walk when the back legs are weak, with a cutout that works for males.",
      loves: [
        "Unisex design with a cutout for male dogs, per the listing.",
        "Integrated leash for control and optional stay-on straps, per the listing.",
        "Machine washable and dryable, with a soft corduroy lining, per the listing.",
      ],
      complaints: [
        "Supports the rear only, not the front legs or chest.",
        "Sizing names are confusing, and owners suggest asking the maker if unsure.",
        "Chest harness is not included if you want to clip the leash to one, per the listing.",
      ],
      coatFit:
        "The padded sling sits under the belly behind the back legs; keep the Golden's belly feathering from bunching, and wash off mud and salt after winter outings.",
      evidence:
        "Moderate: a long-established sling used in veterinary settings, with sizing explained on the maker's site.",
    },
    {
      id: "walkin-wheels-large",
      pill: "Walkin' Wheels Large",
      badge: "Rear-leg wheelchair",
      asin: "B01N3U1J9A",
      listingTitle:
        "Walkin' Wheels Dog Wheelchair - for Large Dogs 70-180 Pounds - Veterinarian Approved - Dog Wheelchair for Back Legs",
      displayName: "Walkin' Wheels dog wheelchair for large dogs, 70 to 180 lb",
      specNote:
        "Rear-support dog wheelchair with a lightweight aluminum frame and adjustable design, for large dogs 70 to 180 lb, folds flat, per the listing",
      verdict:
        "A rear-leg wheelchair for Goldens who can no longer support themselves on their back legs, usually chosen with veterinary guidance.",
      loves: [
        "Supports the back legs so a dog with limited hind-leg mobility can still move around, per the listing.",
        "Adjustable design that can be tailored as the dog's size and needs change, per the listing.",
        "Folds flat for the car or storage, and parts are washable, per the listing.",
      ],
      complaints: [
        "A bigger, more specialized purchase than a harness or sling.",
        "Needs fitting and gradual introduction, ideally with professional guidance.",
        "Less practical on stairs, gravel, or deep snow than on flat ground.",
      ],
      coatFit:
        "Check straps and pads against a Golden's coat and skin, especially if the back legs drag, and keep the coat around the hind legs clean and dry.",
      evidence:
        "Moderate: a well-known dog wheelchair brand, but wheelchairs are a specialized choice with less general owner discussion than harnesses.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a lift harness and a dog sling?",
      answer:
        "A full-body lift harness supports the chest and hips and is often left on for longer periods. A rear sling supports only the back end and is quick to slip on for standing, potty trips, or a few steps. Your veterinarian can help you choose based on why your Golden is weak.",
    },
    {
      question: "What size Help 'Em Up harness fits a Golden Retriever?",
      answer:
        "The listing sizes Medium for 45 to 80 lb and Large for 80 to 125 lb. Many adult Goldens fall in Medium, while heavier males may need Large. Check the maker's sizing and style guidance for your dog.",
    },
    {
      question: "Can a lift harness help my Golden after knee or hip surgery?",
      answer:
        "Owners and makers describe slings and lift harnesses as aids during recovery from surgeries such as cruciate or hip procedures. Follow your surgeon's or rehabilitation therapist's instructions on when and how long to use one.",
    },
    {
      question: "How can I help a senior Golden on icy winter steps?",
      answer:
        "Use a support harness or sling if your dog needs help, add rugs or runners on slick indoor floors, clear ice and snow from steps, and keep potty trips short. Ask your veterinarian if slipping or weakness suddenly gets worse.",
    },
  ],
  sources: [
    { label: "r/goldenretrievers: Help em up harness", href: "https://www.reddit.com/r/goldenretrievers/comments/15q34p0/help_em_up_harness/" },
    { label: "r/goldenretrievers: Help em up harness or the Solvit Carelift for senior dog?", href: "https://www.reddit.com/r/goldenretrievers/comments/16l5zii/help_em_up_harness_or_the_solvit_carelift_for/" },
    { label: "Dog Orthopedic: The Best Lift & Support Harnesses for Senior Dogs", href: "https://dogorthopedic.com/tools/best-dog-lift-harnesses" },
    { label: "Old Dog Mobility: Help 'Em Up Harness review", href: "https://olddogmobility.com/mobility-aids/help-em-up-harness-review/" },
    { label: "GingerLead: Medium/Large unisex sling sizing", href: "https://www.gingerlead.com/dog-slings/dog-support-harness-large-male.htm" },
    { label: "Help 'Em Up harness", href: "https://helpemup.com/" },
  ],
  libraryLinks: ["senior-golden-care", "senior-car-and-stairs", "arthritis", "cruciate-ligament", "golden-retriever-slipping-on-floors", "best-dog-stairs-for-golden-retrievers"],
  relatedGuides: ["best-harnesses"],
  extraLinks: [{ label: "Dog ramps for Golden Retrievers (Owner Consensus)", href: "/gear/best-dog-ramps-for-golden-retrievers" }],
};
