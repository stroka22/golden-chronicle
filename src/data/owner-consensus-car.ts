/**
 * "Golden Owner Consensus" guide: car seat covers and crash-tested harnesses.
 * Synthesized in our own words from the Center for Pet Safety, published reviews,
 * owner posts, and maker specs. Not lab testing by us. No prices or star ratings.
 */

import type { ConsensusGuide } from "./owner-consensus-types";
import { consensusMethod, researchedIso, researchedLabel } from "./owner-consensus-shared";

export const carGuidePath = "/gear/best-car-seat-covers-and-harnesses-for-golden-retrievers" as const;
export const carGuideTitle = "Best Car Seat Covers & Crash-Tested Harnesses for Golden Retrievers (Owner Consensus)";
export const carGuideDescription =
  "A crash-tested harness for safety and a waterproof cover for mud and hair: what the Center for Pet Safety, published reviewers, and owners say for 60 to 80 pound Goldens. Synthesized from public sources, not our own lab testing. No prices.";

export const carGuide: ConsensusGuide = {
  slug: "best-car-seat-covers-and-harnesses-for-golden-retrievers",
  path: carGuidePath,
  heroImage: {
    src: "/images/articles/golden-retriever-secured-in-car-seat-cover-harness.webp",
    alt: "A Golden Retriever lying on a quilted car seat cover, secured by a black car harness clipped to the seat belt",
    caption: "A Golden secured on a seat cover with a car harness.",
  },
  title: carGuideTitle,
  shortTitle: "Car seat covers & harnesses",
  description: carGuideDescription,
  kicker: "Golden Owner Consensus",
  researched: researchedIso,
  researchedLabel,
  intro: [
    "Two jobs, two kinds of product. A harness protects your dog in a crash, and a seat cover protects your car from mud, water, and Golden hair. A cover is not a crash restraint, and most covers say nothing about crash safety.",
    "The harness pick here is the one with independent testing behind it. The three covers are chosen for the jobs owners describe: a back-seat hammock, a hard-bottom seat extender, and an SUV cargo liner. Evidence for the covers is thinner, and each card says so.",
  ],
  picksCountWord: "four",
  methodParagraphs: consensusMethod(
    "the Center for Pet Safety, published harness and seat-cover reviews, and owner posts",
    "The harness has independent test data; the covers rest mostly on maker specs and a few owner posts, which is weaker.",
  ),
  preBuy: {
    heading: "Crash testing is not the same as crash-tested",
    body: "Several makers use the words crash-tested in a title. The Center for Pet Safety, an independent nonprofit, publishes a protocol and lists the harnesses that passed. One reviewer notes that Ruffwear's Load Up is not CPS-certified, though Ruffwear publishes its own commissioned test data. Check the CPS list before trusting a claim.",
    links: [
      { label: "Car harnesses in the Golden library", href: "/library/car-harnesses" },
      { label: "Motion sickness in the Golden library", href: "/library/motion-sickness" },
    ],
  },
  themesHeading: "What owners and reviewers keep saying",
  themes: [
    {
      heading: "Harness first, cover second",
      body: "A harness is the safety product and a cover is the cleanliness product. Reviewers who rank harnesses by crash testing lead with the Sleepypod Clickit Sport, and the independent Center for Pet Safety certified it after a July 2014 test.",
    },
    {
      heading: "Size by chest, not weight",
      body: "Sleepypod sizes the Clickit Sport by chest measurement, taken just behind the front legs. A Large is 28.5 to 34 inches and an Extra Large is 34.5 to 40, per the listing, so a 60 to 80 pound Golden may be either size. Measure before you order.",
    },
    {
      heading: "A published guide notes weight limits",
      body: "A published roundup says the Clickit Sport is certified for dogs up to 90 pounds and that the Clickit Range is the only certified harness it found for dogs past 90 pounds, certified from 18 to 110 pounds. For a very large male Golden, read the maker's size chart.",
    },
    {
      heading: "Hammocks can sag under big dogs",
      body: "A seat-cover maker's own comparison says hammock-style covers work well for lighter dogs and short trips, while big dogs and two-dog rides add stress that can lead to sag. A Golden owner's review of a hard-bottom cover describes a dog that was hard on the back seat.",
    },
    {
      heading: "Measure your back seat",
      body: "Covers are universal fit, but vehicles are not. The URPOWER listing says to measure your rear seat before buying, especially with captain's chairs or a large center console.",
    },
  ],
  picks: [
    {
      id: "sleepypod-clickit-sport",
      pill: "Sleepypod Clickit Sport",
      badge: "CPS-certified harness",
      asin: "B08JRN7S23",
      listingTitle: "Sleepypod® Clickit Sport, Crash-Tested Dog Car Harness, Robin Egg Blue, L",
      displayName: "Sleepypod Clickit Sport crash-tested dog car harness, size Large",
      specNote: "car harness that threads through the vehicle seat belt, sized by chest; the Large listing is for a 28.5 to 34 inch chest",
      verdict:
        "The one harness here with independent crash-test backing: the Center for Pet Safety lists it as having passed testing and certified. It is the pick to start with if safety is the priority.",
      loves: [
        "Passed Center for Pet Safety testing and is listed as certified, tested in July 2014, per the CPS page.",
        "Doubles as a walking harness, with leash rings, per the listing.",
        "Reflective strips for visibility, per the listing.",
      ],
      complaints: [
        "Sizing is by chest, so measure carefully; this listing is the Large size only.",
        "A published roundup says the certification covers dogs up to 90 pounds, so a very large Golden needs a size check.",
        "Fit and use matter in a harness. Follow the maker's instructions and use it in the back seat.",
      ],
      coatFit:
        "Measure the chest through the coat, just behind the front legs, and press the fur down so you do not size up. Check the fit again after a grooming or a shedding season, because a thick coat can change how it sits.",
      evidence:
        "Strong for crash performance: the CPS certification page and several published harness roundups agree. Little in the way of Golden owner threads in what we read.",
    },
    {
      id: "active-pets-hammock",
      pill: "Active Pets XL hammock",
      badge: "Back-seat hammock",
      asin: "B07ZJYGRQ6",
      listingTitle:
        "Active Pets XL Dog Car Hammock, Waterproof Back Seat Cover Protector | Black 50\" x 63\" 600D Oxford Bench Coverage for Trucks, sedans, SUVs, vacuums & Wipes Clean, Machine Washable pet Travel Gear",
      displayName: "Active Pets XL dog car hammock, waterproof back seat cover",
      specNote: "waterproof 600D Oxford back-seat hammock for the full bench, headrest straps, seat belt slots",
      verdict:
        "A common hammock choice that covers the full rear bench and the footwell gap, with slots so seat belts can still be used. It protects the car but does not restrain the dog.",
      loves: [
        "Full bench coverage, down to the floor, per the listing.",
        "Waterproof 600D Oxford fabric that wipes clean and is machine washable, per the listing.",
        "Seat belt slots so the outer belts still work, per the listing.",
      ],
      complaints: [
        "A hammock is not a crash restraint.",
        "A maker's comparison says hammocks can sag under big dogs on long drives.",
        "Universal fit, so measure the rear bench first.",
      ],
      coatFit:
        "Good against mud, drool, and shed hair on a wet Golden. Shake out the hair before washing so the machine does not clog.",
      evidence:
        "Thin: listing specs and general hammock-versus-hard-bottom guidance. We found no detailed Golden-owner reports on this model.",
    },
    {
      id: "urpower-extender",
      pill: "URPOWER hard-bottom",
      badge: "Hard-bottom extender",
      asin: "B0C93QVJZX",
      listingTitle:
        "URPOWER Back Seat Extender for Dogs, Large Hard Bottom Dog Car Seat Cover | 550 lbs Support, Adds 45% More Space, High Density Foam Padding, Waterproof 900D Oxford Heavy Duty Dog Hammock for Car SUV",
      displayName: "URPOWER hard-bottom back seat extender and dog car seat cover",
      specNote: "hard-bottom seat extender, 52 by 24.8 inches, waterproof 900D Oxford, non-slip backing, headrest straps",
      verdict:
        "A hard-bottom option for owners whose Goldens fall into the footwell or sag in a hammock. It is a stiffer platform, and the listing says it supports up to 550 pounds.",
      loves: [
        "A reinforced hard bottom that fills the footwell gap, per the listing.",
        "Non-slip backing and headrest straps, per the listing.",
        "Waterproof 900D Oxford fabric, per the listing.",
      ],
      complaints: [
        "Fit varies; the listing says to measure, especially with captain's chairs or a large center console.",
        "Not a crash restraint.",
        "Bulky when stored.",
      ],
      coatFit:
        "Suits a Golden that rides in the back seat and shifts around; the platform keeps the footwell filled so a big dog does not drop between seats.",
      evidence:
        "Thin: listing specs, a published hard-bottom-versus-hammock comparison, and a Golden owner's blog review of a hard-bottom cover.",
    },
    {
      id: "meadowlark-cargo",
      pill: "Meadowlark cargo liner",
      badge: "SUV cargo liner",
      asin: "B08XP38947",
      listingTitle:
        "Meadowlark SUV Cargo Liner Dog Seat Covers, Double Stitched & Extra Padded, Water Repellant, Anti Shock, Non-Slip, Car Cover Trunk Mat, Dog Accessories, Pet Car Seat Protector for Fur & Mud",
      displayName: "Meadowlark SUV cargo liner for dogs",
      specNote: "padded, water-repellent SUV cargo-area liner with a non-slip backing; the listing selects a 74 by 41 inch size",
      verdict:
        "A cargo-area liner for owners whose Golden rides in the back of an SUV, not on the back seat. It protects the cargo floor and sides from mud and hair.",
      loves: [
        "Padded, double-stitched construction, per the listing.",
        "Water-repellent and non-slip, per the listing.",
        "Covers the cargo floor for muddy hikes and wet-dog trips.",
      ],
      complaints: [
        "Cargo-area travel is its own safety question; it is not a harness or a certified crate.",
        "Size depends on the vehicle, and the listing offers different sizes.",
        "We found no independent testing of this liner.",
      ],
      coatFit:
        "Good for a muddy, wet, shedding Golden after a hike. Shake it out outside; Golden hair clings to padded fabric.",
      evidence:
        "Thin: listing specs only. We found no detailed owner reports in the sources we read.",
    },
  ],
  faqs: [
    {
      question: "Is a seat cover enough to keep my Golden safe in the car?",
      answer:
        "No. A seat cover protects the car, not the dog. For safety, look for a harness with independent crash-test results, such as the Center for Pet Safety's certified list, and use it in the back seat.",
    },
    {
      question: "What size Sleepypod Clickit Sport does a Golden need?",
      answer:
        "It is sized by chest, just behind the front legs. Per the listing, Large is 28.5 to 34 inches and Extra Large is 34.5 to 40. Measure your dog, check the maker's size chart, and ask the maker if your dog is between sizes.",
    },
    {
      question: "Hammock or hard-bottom cover for a big Golden?",
      answer:
        "A maker's comparison says hammocks suit lighter dogs and short trips, and that big dogs can cause sag. A hard bottom fills the footwell but is bulkier. Measure your rear seat and think about how your dog rides.",
    },
    {
      question: "Is every crash-tested harness certified?",
      answer:
        "No. Crash-tested can be a maker's claim. The Center for Pet Safety publishes a protocol and a list of what passed. One reviewer notes that Ruffwear's Load Up is not CPS-certified, although Ruffwear publishes its own commissioned test data.",
    },
  ],
  sources: [
    { label: "Center for Pet Safety: Sleepypod Clickit Sport certification", href: "https://centerforpetsafety.org/sleepypod-clickit-sport/" },
    { label: "Center for Pet Safety: 2013 harness study results", href: "https://centerforpetsafety.org/2013-harness-crash-test-study-results/" },
    { label: "The Pet Gear Lab: Best crash-tested dog car harnesses", href: "https://thepetgearlab.com/guides/best-dog-car-harnesses/" },
    { label: "Four Legged Guests: Ruffwear Load Up review (no CPS certification)", href: "https://fourleggedguests.com/gear-care/travel-car/ruffwear-load-up-harness-review/" },
    { label: "Whisker Bark: Hard-bottom vs hammock dog seat covers for big dogs", href: "https://whiskerbark.com/blogs/travel/hard-bottom-vs-hammock-dog-seat-covers-for-big-dogs" },
    { label: "A Golden owner's review of a hard-bottom dog car seat cover", href: "https://eathealthy365.com/a-review-of-a-hard-bottom-dog-car-seat-cover/" },
    { label: "r/BuyItForLife: Hard-bottom hammock dog car seat cover", href: "https://www.reddit.com/r/BuyItForLife/comments/1pvo09g/hard_bottom_hammock_dog_car_seat_cover/" },
    { label: "r/BuyItForLife: Hardbottom backseat hammock for my dog", href: "https://www.reddit.com/r/BuyItForLife/comments/1kjblvx/hardbottom_backseat_hammock_for_my_dog/" },
  ],
  libraryLinks: ["car-harnesses", "motion-sickness", "interstate-travel", "do-goldens-shed", "hot-pavement", "grooming-and-shedding"],
  relatedGuides: ["best-harnesses", "best-crates", "best-vacuums"],
  extraLinks: [{ label: "Our vacuum guide for Golden hair in the car", href: "/gear/best-vacuums-for-golden-retriever-hair" }],
};
