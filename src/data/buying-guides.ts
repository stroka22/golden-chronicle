import { libraryArticles } from "@/content/site-library";
import type { HeroImage } from "@/content/types";
import { amazonPicks, type AmazonPick, type AmazonPickCategoryId } from "@/data/amazon-picks";

/**
 * Category buying guides under /gear/best-*.
 *
 * Every product comes from the checked list in `amazon-picks.ts`, looked up by
 * ASIN. A guide only adds an editorial "Best for" tag. Do not add a price, a
 * rating, a lab-test claim, or an ASIN that is not already on the checked list.
 */

export type GuidePick = { asin: string; bestFor: string; top?: boolean };

export type GuideSection = {
  id: string;
  heading: string;
  intro?: string;
  picks: readonly GuidePick[];
};

export type BuyingGuide = {
  slug: string;
  path: `/gear/best-${string}`;
  /** H1 and page title. */
  title: string;
  /** Short label for links and breadcrumbs. */
  shortTitle: string;
  description: string;
  /** Shown on the /gear grid card. */
  cardBlurb: string;
  intro: readonly string[];
  /** Categories the guide's products must come from. */
  categories: readonly AmazonPickCategoryId[];
  lookFor: readonly string[];
  avoid: readonly string[];
  sections: readonly GuideSection[];
  faqs: readonly { question: string; answer: string }[];
  /** Library article slugs, validated against the site library. */
  libraryLinks: readonly string[];
  /** Optional editorial hero photo (see HeroImage in src/content/types.ts). */
  heroImage?: HeroImage;
};

export const buyingGuides: readonly BuyingGuide[] = [
  {
    slug: "best-brushes",
    path: "/gear/best-brushes",
    title: "Best Brushes & Grooming Tools for Golden Retrievers",
    shortTitle: "Best brushes & grooming tools",
    description:
      "The best brushes and grooming tools for Golden Retrievers: slicker brushes, undercoat rakes, a deshedding tool and more, curated by double-coat fit, safe use, and owner demand. No prices.",
    cardBlurb: "Slicker brushes, an undercoat rake, a deshedding tool, a nail grinder, and bath and ear care.",
    intro: [
      "A Golden has a dense double coat: a water-shedding outer coat over a soft undercoat that lets go in clumps twice a year. The right tool reaches the undercoat without scraping skin or yanking mats.",
      "Everything below is on our checked Amazon list, curated by Golden fit, coat safety, and owner demand. These are products, not our own lab testing.",
      "Most owners end up using more than one tool: a slicker for feathering, and a rake or deshedding tool when the undercoat lets go. Match the tool to the part of the coat, and stop if the dog pulls away.",
    ],
    categories: ["grooming"],
    lookFor: [
      "A large size. Small brush heads take far longer on a Golden’s ribcage, thighs, and tail.",
      "A slicker with a self-cleaning button for feathering, ears, and britches, where tangles start.",
      "An undercoat rake or deshedding tool made for long-haired dogs over 50 lb for seasonal blowouts.",
      "Tools that glide. If a brush grabs and pulls, stop and switch tools.",
    ],
    avoid: [
      "Using a deshedding tool daily, on a wet coat, or over a mat.",
      "Raking the legs, head, or tail. Use the rake on the body only.",
      "Cutting a mat out with scissors, and shaving a Golden to cut shedding.",
      "Skipping the brush before a bath. Brush first, then soak the coat to the skin.",
    ],
    sections: [
      {
        id: "brushes-rakes",
        heading: "Brushes, rakes & deshedding tools",
        picks: [
          { asin: "B000YIWVA0", bestFor: "Best for ears, chest feathering, and britches", top: true },
          { asin: "B07P2N8HQH", bestFor: "Best for reaching the dense undercoat", top: true },
          { asin: "B07MZDTG76", bestFor: "Best for seasonal shed blowouts", top: true },
          { asin: "B00ZGPI3OY", bestFor: "Best as a second slicker for tangles and feathering" },
        ],
      },
      {
        id: "nails-baths-ears",
        heading: "Nails, bath day & ears",
        picks: [
          { asin: "B07W85ZPL1", bestFor: "Best for gradual, low-stress nail trims", top: true },
          { asin: "B005CUTWDE", bestFor: "Best for bath-day itch relief (not medicated)" },
          { asin: "B0056EAKUA", bestFor: "Best for routine cleaning of floppy ears" },
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best brush for a Golden Retriever?",
        answer:
          "A large slicker brush handles feathering, ears, and britches, and an undercoat rake or deshedding tool handles the undercoat during a seasonal blowout. Most Golden homes end up with one of each, which makes a simple grooming kit. Many owners add a nail grinder, a dog shampoo, and an ear cleaner. Pick tools your dog tolerates and you will actually use.",
      },
      {
        question: "Is a deshedding tool safe for a Golden?",
        answer:
          "It can be, used gently. A deshedding tool or undercoat rake made for long-haired dogs over 50 lb is the usual choice for the seasonal blowout. Use it on a dry, brushed coat, not over mats, and not every day. Overuse can pull healthy coat. If your dog flinches or the tool pulls, stop and ask a groomer or your vet.",
      },
      {
        question: "How often should I brush a Golden?",
        answer:
          "About weekly in ordinary weeks and daily during a heavy shed. A few minutes on the ears, collar line, and backs of the legs beats a monthly battle.",
      },
      {
        question: "Should I shave my Golden to stop the shedding?",
        answer:
          "No. The double coat helps insulate against heat and cold, and shaving does not stop shedding. Regular brushing is the routine fix. See our library guide on shaving a Golden.",
      },
    ],
    heroImage: {
      src: "/images/articles/golden-retriever-coat-brushing-grooming.webp",
      alt: "Relaxed Golden Retriever being brushed with a wooden-handle brush on a cream rug",
      caption: "Gentle brushing keeps a Golden's feathered coat tangle-free.",
    },
    libraryLinks: ["choosing-a-brush", "grooming-and-shedding", "how-often-to-brush", "shedding-season", "mats-and-feathering", "nail-trims", "best-nail-grinder-for-golden-retrievers", "best-dematting-tool-for-golden-retrievers"],
  },
  {
    slug: "best-crates",
    path: "/gear/best-crates",
    heroImage: {
      src: "/images/articles/golden-retriever-resting-in-open-wire-crate.webp",
      alt: "A relaxed Golden Retriever lying on a cream cushion inside an open wire dog crate in a warm living room",
      caption: "A Golden resting in an open crate.",
    },
    title: "Best Crates & Gates for Golden Retrievers",
    shortTitle: "Best crates & gates",
    description:
      "The best crates and gates for Golden Retrievers: 42-inch crates for adult Goldens, divider guidance for puppies, and tall gates, curated by breed size, safety, and owner demand. No prices.",
    cardBlurb: "42-inch crates with divider guidance for puppies, plus tall gates for doorways and open rooms.",
    intro: [
      "Buy the crate for the adult Golden and let a divider shrink it for the puppy. On our checked list, the 42-inch size is the usual adult Golden size. Measure your own dog to be sure.",
      "Gates do the rest of the work: a tall, wide gate keeps a big, bouncy Golden out of the kitchen and off the stairs. Every product below is on our checked Amazon list, curated by Golden fit, safety, and owner demand.",
      "Measure your own dog before you buy: nose to the base of the tail, and floor to the top of the head or ears, then compare that with the crate’s usable space. A crate that looks large in a photo can still be short for a grown Golden.",
    ],
    categories: ["crates-gates"],
    lookFor: [
      "A 42-inch crate for an adult Golden, with a divider so a puppy gets only the space it needs.",
      "A double door, so you can place the crate against a wall or in a corner and still have an easy way in.",
      "A tray that slides out for cleaning, and a design that folds for car or travel use.",
      "A gate at least 36 inches tall for a big dog, wide enough for your doorway.",
    ],
    avoid: [
      "A crate so large that a puppy can use one end as a bathroom.",
      "Using a crate as punishment. It should be a bedroom, not a time-out.",
      "A pressure-mounted gate at the top of stairs. Use a wall-mounted gate there.",
      "A short gate for a jumper or a gate-hopping adolescent Golden.",
    ],
    sections: [
      {
        id: "crates",
        heading: "42-inch crates",
        picks: [
          { asin: "B000QFT1RC", bestFor: "Best for an adult Golden’s everyday crate", top: true },
          { asin: "B002IQM8S6", bestFor: "Best for a large-dog crate that Wirecutter picked" },
          { asin: "B09G4MP29H", bestFor: "Best for a growing puppy (comes with a divider)", top: true },
        ],
      },
      {
        id: "gates",
        heading: "Tall gates",
        picks: [
          { asin: "B001OC5UNA", bestFor: "Best for standard doorways and hallways", top: true },
          { asin: "B0GG92XCQT", bestFor: "Best for wide doorways and open-plan rooms" },
          { asin: "B0F2M4C28K", bestFor: "Best for jumpers and gate-hopping adolescents", top: true },
        ],
      },
    ],
    faqs: [
      {
        question: "What size crate does an adult Golden Retriever need?",
        answer:
          "The 42-inch size is the usual adult Golden size on our checked list. Your dog should be able to stand, turn around, and lie out comfortably. Measure your own dog, since Goldens vary.",
      },
      {
        question: "How do I crate a Golden puppy in an adult-size crate?",
        answer:
          "Use a divider to give the puppy room to stand, turn, and lie down, but not enough to use one end as a bathroom. Move the divider back as your puppy grows. Our Amazon Basics 42-inch pick includes one.",
      },
      {
        question: "Wire or plastic crate for a Golden?",
        answer:
          "The crates on this page are folding wire crates, which give airflow, a visible view, and a divider. Plastic travel crates have a different role, so check airline and vehicle rules before you buy one for travel.",
      },
      {
        question: "How tall should a dog gate be for a Golden?",
        answer:
          "Look for at least 36 inches. A 36-inch gate is a better barrier for a big dog than a 30-inch one, and a very tall gate suits a jumper. Use a wall-mounted gate at the top of stairs.",
      },
    ],
    libraryLinks: ["crate-size", "how-big-do-goldens-get", "alone-time", "car-harnesses", "puppy-proofing"],
  },
  {
    slug: "best-dog-beds",
    path: "/gear/best-dog-beds",
    heroImage: {
      src: "/images/articles/golden-retriever-sleeping-on-cream-bolster-bed.webp",
      alt: "A Golden Retriever curled up asleep on a plush cream bolster dog bed beside a sunny window",
      caption: "A Golden asleep on a cushioned bolster bed.",
    },
    title: "Best Dog Beds for Golden Retrievers: Sizes, Foam & Covers",
    shortTitle: "Best dog beds",
    description:
      "Our checked Amazon picks for Golden Retriever dog beds: XL sizes, thick support foam, and washable covers, curated by size, comfort, and owner demand. For what owners say about 70+ lb Goldens, see the Owner Consensus guide. No prices.",
    cardBlurb: "XL support-foam beds with washable covers, plus an elevated cot for warm weather.",
    intro: [
      "Goldens are a large breed prone to hip and elbow problems, and a thick, supportive bed helps a big dog lie down and get up. Size matters as much as foam: a Golden stretched out needs real length.",
      "Every bed below is on our checked Amazon list, curated by Golden size, support, and owner demand. “Orthopedic” is a marketing term, not a medical one, so ask your vet about a dog with joint pain.",
    ],
    categories: ["beds"],
    lookFor: [
      "Length first. An XL bed of about 44 inches suits a 55 to 75 lb Golden stretched out.",
      "Thick support foam. Egg-crate or high-density foam keeps a heavy dog off the floor.",
      "A removable, washable cover. Goldens shed, drool, and bring in mud.",
      "A low entry edge, so an older or stiff dog can step on without climbing over a bolster.",
    ],
    avoid: [
      "Buying a Large bed for a Golden who wants the XL. Check the dimensions against your dog.",
      "Thin, fluffy beds that flatten under a large dog.",
      "Treating “orthopedic” as a treatment. It describes a bed, not a diagnosis.",
      "Chewable stuffing and cover trim if your Golden still chews beds. Supervise a new bed.",
    ],
    sections: [
      {
        id: "beds",
        heading: "Support-foam beds & cots",
        picks: [
          { asin: "B0BDLGZCTY", bestFor: "Best for a full-grown Golden who stretches out", top: true },
          { asin: "B0B1ZYGR52", bestFor: "Best for heavy or older Goldens (thick foam, waterproof cover)", top: true },
          { asin: "B0GRBV8C2B", bestFor: "Best for deep 7-inch foam (confirm the 7-inch bed)", top: true },
          { asin: "B09D2XLCNK", bestFor: "Best for a removable, washable cover" },
          { asin: "B07PF1LDMP", bestFor: "Best for airflow in warm weather", top: true },
        ],
      },
    ],
    faqs: [
      {
        question: "What size bed does a Golden Retriever need?",
        answer:
          "Most adult Goldens do best in an XL bed of about 44 by 32 inches, which fits a 55 to 75 lb dog stretched out. Some do fine in a Large (about 41 by 27 inches). Check that it is long enough for your dog. The best bed for your Golden is usually that size with thick support foam and a washable cover.",
      },
      {
        question: "Do Goldens need an orthopedic bed?",
        answer:
          "Goldens are a large breed, and a thick, supportive bed helps any big dog, especially a senior. “Orthopedic” is a marketing term, not a medical one. A dog with limping or stiffness needs a vet, not just a bed.",
      },
      {
        question: "What should I look for in a washable bed cover?",
        answer:
          "A zip-off cover that fits in your washer and a waterproof liner under it. Wash covers regularly, since Golden hair, drool, and mud collect fast.",
      },
      {
        question: "Is an elevated cot good for a Golden?",
        answer:
          "An elevated cot keeps air moving under a thick-coated Golden, so it suits warm weather and porches. For a senior or sore dog, add a thick pad or choose a foam bed.",
      },
    ],
    libraryLinks: ["senior-golden-care", "arthritis", "hip-dysplasia", "pain-signs", "senior-car-and-stairs"],
  },
  {
    slug: "best-vacuums",
    path: "/gear/best-vacuums",
    heroImage: {
      src: "/images/articles/golden-retriever-hair-and-grooming-tools-floor.webp",
      alt: "Tufts of golden fur on a hardwood floor beside a pet hair rake and lint roller, with a Golden Retriever lying on a rug behind",
      caption: "Golden hair and the tools that pick it up.",
    },
    title: "Hair Cleanup Picks for Golden Retrievers: Tools, Rollers & Handhelds",
    shortTitle: "Hair cleanup picks",
    description:
      "Our checked Amazon picks for Golden hair cleanup: robot and handheld vacuums, a fur roller, and car and furniture brushes, curated by long-hair performance and owner demand. For full-size vacuums, see the Owner Consensus guide. No prices.",
    cardBlurb: "Handheld and robot vacuums, a reusable fur roller, and a rubber brush for car seats and furniture.",
    intro: [
      "Goldens shed all year, with heavier seasonal blowouts. Long hair wraps brush rolls, clings to fabric, and settles in the car. The best setup mixes a daily floor tool with a quick fix for furniture and seats.",
      "Everything below is on our checked Amazon list, curated for Golden hair and owner demand. Our list has handheld and robot vacuums and hand tools, not full-size upright vacuums.",
    ],
    categories: ["cleanup"],
    lookFor: [
      "A rubber or roller tool for furniture and car seats, where hair weaves into fabric.",
      "A handheld vacuum for quick cleanups on the sofa, stairs, and the car.",
      "A robot vacuum for daily floor upkeep, with an easy way to clear hair from the brush.",
      "A big dustbin or self-empty base. Golden hair fills a small bin fast.",
    ],
    avoid: [
      "Expecting a general-purpose robot vacuum to handle a heavy shed alone. Long hair can tangle in a brush roll.",
      "Skipping brushing. A brushed Golden sheds less onto your floor.",
      "Using sticky sheets on every item. A reusable roller is less wasteful.",
      "Waiting for a shedding season to start cleaning. A short daily pass beats a weekly marathon.",
    ],
    sections: [
      {
        id: "hair-cleanup",
        heading: "Hair tools & vacuums",
        picks: [
          { asin: "B00BAGTNAQ", bestFor: "Best for hair on carpet and fabric (no sheets needed)", top: true },
          { asin: "B0042B4B3U", bestFor: "Best for car seats and upholstery", top: true },
          { asin: "B07CB6RBSP", bestFor: "Best for quick furniture and car cleanups", top: true },
          { asin: "B0DWG1K24K", bestFor: "Best for daily floor upkeep", top: true },
          { asin: "B08QZVSC8D", bestFor: "Best for hands-off floors with a self-empty base" },
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best vacuum for Golden Retriever hair?",
        answer:
          "There is no single answer. Many Golden homes combine a handheld vacuum for furniture and the car, a robot vacuum for daily floors, and a rubber tool or roller for fabric. Match the tool to the surface.",
      },
      {
        question: "Will a robot vacuum handle Golden hair?",
        answer:
          "It helps with daily upkeep, but the two robot vacuums on our list are not pet-specific, and thick Golden hair may tangle in the brush roll. Plan on clearing the brush.",
      },
      {
        question: "How do I get Golden hair off furniture and car seats?",
        answer:
          "A rubber brush or reusable roller pulls hair out of fabric without sheets, and a handheld vacuum finishes the job. A seat cover keeps hair off the car in the first place.",
      },
      {
        question: "How can I reduce shedding around the house?",
        answer:
          "Brush regularly, daily in a heavy shed. A dog who is brushed leaves less hair on the sofa. Shedding that seems unusual, patchy, or paired with itching is worth a vet visit.",
      },
    ],
    libraryLinks: ["do-goldens-shed", "shedding-season", "fall-shedding", "spring-shedding", "how-often-to-brush"],
  },
  {
    slug: "best-harnesses",
    path: "/gear/best-harnesses",
    heroImage: {
      src: "/images/articles/golden-retriever-wearing-no-pull-harness-trail.webp",
      alt: "A happy Golden Retriever walking on a pine-needle forest trail wearing a padded forest-green front-clip harness",
      caption: "A well-fitted front-clip harness on a morning trail walk.",
    },
    title: "Best Harnesses, Leashes & Car Restraints for Golden Retrievers",
    shortTitle: "Best harnesses, leashes & car restraints",
    description:
      "The best harnesses, leashes, and car restraints for Golden Retrievers: no-pull walking harnesses, 6-ft and long-line leashes, and crash-tested car harnesses, curated by fit, safety, and owner demand. No prices.",
    cardBlurb: "No-pull walking harnesses, leashes, a long line, and car travel harnesses with certification notes.",
    intro: [
      "A Golden has a deep chest and a strong pull toward every smell. Fit is the first test: measure the chest, then check the maker’s size chart before you order.",
      "Everything below is on our checked Amazon list, curated by Golden fit, safety, and owner demand. For the car, we separate harnesses that are on the Center for Pet Safety certified list from ones with only a maker’s crash-test claim.",
    ],
    categories: ["harnesses-leashes", "travel"],
    lookFor: [
      "A padded chest panel and adjustment at the chest, neck, and girth for a deep-chested dog.",
      "A front clip, or front and back clips, if your Golden pulls.",
      "A 6-ft leash with a padded handle for everyday walks, and a long line for recall practice.",
      "For the car, a harness on the Center for Pet Safety certified list, and a maker’s fit guide.",
    ],
    avoid: [
      "A long line clipped to a collar or headcollar. Use it with a harness.",
      "Guessing the size. Measure the chest first.",
      "Treating a seat cover as a restraint. It protects the seat, not the dog.",
      "A headcollar without a slow introduction with treats.",
    ],
    sections: [
      {
        id: "walking",
        heading: "Walking harnesses & leashes",
        picks: [
          { asin: "B0CLB5H8MZ", bestFor: "Best for everyday walks with a padded chest panel", top: true },
          { asin: "B01M8JT6FT", bestFor: "Best for front and back clips and padding" },
          { asin: "B000BHT5OE", bestFor: "Best for strong pullers", top: true },
          { asin: "B00074L4W2", bestFor: "Best for very strong pullers who accept a headcollar" },
          { asin: "B099WM7ZT7", bestFor: "Best for an everyday 6-ft leash", top: true },
          { asin: "B08574XLL8", bestFor: "Best for evening walks (reflective)" },
          { asin: "B072MNCJ8K", bestFor: "Best for recall practice on a long line" },
        ],
      },
      {
        id: "car-travel",
        heading: "Car restraints & seat protection",
        picks: [
          { asin: "B08JQQF9YX", bestFor: "Best for a car harness on the Center for Pet Safety certified list", top: true },
          { asin: "B0064ACNLO", bestFor: "Best for a maker-stated crash-tested harness (not CPS certified)", top: true },
          { asin: "B0727Y5ZD7", bestFor: "Best for keeping hair and mud off the seats (not a restraint)" },
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best harness for a Golden Retriever that pulls?",
        answer:
          "A front-clip or front-and-back-clip harness gives you more control than a back clip alone. Measure the chest and check the size chart. Pair it with a 6-ft leash for everyday walks, or a long line clipped to the harness for recall practice. Teach loose-leash walking with treats and practice, since a harness is a tool, not the training.",
      },
      {
        question: "Is a car harness really necessary for a Golden?",
        answer:
          "A loose dog is a risk to itself and the people in the car. Public-health pages describe a crash-tested harness or a secured crate. A seat cover does not restrain your dog.",
      },
      {
        question: "What does “crash tested” mean on a harness?",
        answer:
          "It depends on who says so. The Sleepypod Clickit Sport on our list is on the Center for Pet Safety certified harness list. The Kurgo Tru-Fit is crash tested according to its maker, and it is not on that list. Follow the maker’s fit guide for either.",
      },
      {
        question: "How do I size a harness for a Golden?",
        answer:
          "Measure around the widest part of the chest, then compare it with the maker’s size chart. Sizes differ by brand, so do not assume Large fits. For a puppy, choose a harness that fits now and adjusts as the puppy grows, and re-measure often.",
      },
    ],
    libraryLinks: ["car-harnesses", "traveling-with-a-golden-retriever", "training-basics", "loose-leash-walking", "motion-sickness", "senior-car-and-stairs"],
  },
];

function pickFor(asin: string, categories: readonly AmazonPickCategoryId[], slug: string): AmazonPick {
  const pick = amazonPicks.find((item) => item.asin === asin);
  if (!pick) throw new Error(`Buying guide ${slug} uses an ASIN that is not on the checked list: ${asin}`);
  if (!categories.includes(pick.category)) {
    throw new Error(`Buying guide ${slug} uses ${asin}, which is in ${pick.category}, not ${categories.join("/")}.`);
  }
  return pick;
}

/** Validate every guide once at import time: ASINs, categories, duplicates, library slugs, FAQ count. */
for (const guide of buyingGuides) {
  const seen = new Set<string>();
  for (const section of guide.sections) {
    for (const entry of section.picks) {
      pickFor(entry.asin, guide.categories, guide.slug);
      if (seen.has(entry.asin)) throw new Error(`Buying guide ${guide.slug} lists ${entry.asin} twice.`);
      seen.add(entry.asin);
    }
  }
  if (guideTopPicks(guide).length < 3) throw new Error(`Buying guide ${guide.slug} needs at least three Top Picks.`);
  if (guide.faqs.length < 3 || guide.faqs.length > 4) throw new Error(`Buying guide ${guide.slug} needs 3 to 4 FAQs.`);
  for (const slug of guide.libraryLinks) {
    if (!libraryArticles.some((article) => article.slug === slug)) {
      throw new Error(`Buying guide ${guide.slug} links to an unknown library article: ${slug}`);
    }
  }
}

export function guideProducts(guide: BuyingGuide): AmazonPick[] {
  return guide.sections.flatMap((section) => section.picks.map((entry) => pickFor(entry.asin, guide.categories, guide.slug)));
}

export function guideTopPicks(guide: BuyingGuide) {
  return guide.sections.flatMap((section) => section.picks.filter((entry) => entry.top));
}

export function guidePick(guide: BuyingGuide, asin: string): AmazonPick {
  return pickFor(asin, guide.categories, guide.slug);
}
