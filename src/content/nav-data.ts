import { buyingGuides } from "@/data/buying-guides";
import { ownerConsensusGuides } from "@/data/owner-consensus-guides";

export type NavLink = { href: string; label: string };

export type NavGroup = {
  id: string;
  label: string;
  href: string;
  links: NavLink[];
  /** Null hides the extra "All …" row. The heading still links to `href`. */
  allLabel?: string | null;
};

export type NavSection = {
  id: string;
  label: string;
  href: string;
  /** Shorter desktop bar label, used only when the full name does not fit. */
  barLabel?: string;
  /** Footer row of the mega menu, and the phone accordion's hub link. */
  hubLabel?: string;
  /** Product item. Drawn with a gold dot, and as a card on a phone. */
  gold?: boolean;
  groups: NavGroup[];
};

const link = (href: string, label: string): NavLink => ({ href, label });

/** "Conditions & symptoms" → "All conditions & symptoms". Names such as Leo’s stay capped. */
export function allOf(label: string) {
  const rest = /^Leo[’']s\b/.test(label) ? label : `${label.charAt(0).toLowerCase()}${label.slice(1)}`;
  return `All ${rest}`;
}

/** Short menu label for a consensus guide, derived from its title so new guides appear without edits here. */
export function consensusNavLabel(title: string) {
  return title
    .replace(/\s*\(Owner Consensus\)/i, "")
    .replace(/:.*$/, "")
    .replace(/\s+&\s+Large Double-Coated Dogs/i, "")
    .replace(/Golden Retriever Hair/, "Golden Hair")
    .replace(/Golden Retrievers/g, "Goldens")
    .trim();
}

/** Newest consensus guides first. The routine appends to the end of the list. */
const MENU_CONSENSUS_LIMIT = 6;

/** Gear section: built from the guide data, so new Owner Consensus guides and Best guides list themselves. */
export function gearNav(): NavSection {
  const consensus = [...ownerConsensusGuides].reverse();
  return {
    id: "gear",
    label: "Gear",
    href: "/gear",
    hubLabel: "All gear",
    groups: [
      {
        id: "owner-consensus",
        label: "Owner Consensus guides",
        href: "/gear",
        allLabel: `All ${consensus.length} Owner Consensus guides`,
        links: consensus.slice(0, MENU_CONSENSUS_LIMIT).map((guide) => link(guide.path, consensusNavLabel(guide.title))),
      },
      {
        id: "best-guides",
        label: "Best buying guides",
        href: "/gear#buying-guides-heading",
        allLabel: null,
        links: buyingGuides.map((guide) => link(guide.path, guide.shortTitle.charAt(0).toUpperCase() + guide.shortTitle.slice(1))),
      },
      {
        id: "picks",
        label: "Picks & gifts",
        href: "/gear",
        allLabel: null,
        links: [
          link("/gear/amazon-picks", "Most popular Amazon picks"),
          link("/gear/christmas-gifts", "Christmas gifts for Goldens"),
        ],
      },
    ],
  };
}

/**
 * Desktop mega menu and phone accordion. Group `href` is the "all" link.
 * `assertNavigation` fails the build when any href here is not a real route,
 * and when an "all" link does not match the published guide count.
 */
export const primaryNav: NavSection[] = [
  {
    id: "get-a-golden",
    label: "Get a Golden",
    href: "/get-a-golden",
    groups: [
      {
        id: "compare-choose",
        label: "Compare & choose",
        href: "/get-a-golden/compare-choose",
        links: [
          link("/tools/is-a-golden-right-for-me", "Is a Golden right for me?"),
          link("/library/english-cream-golden-retrievers", "English Cream"),
          link("/library/field-and-show-golden-retrievers", "Field and show"),
          link("/library/golden-retriever-vs-labrador", "Golden vs Labrador"),
          link("/library/golden-retriever-vs-goldendoodle", "Golden vs Goldendoodle"),
        ],
      },
      {
        id: "breeders",
        label: "Breeders & clearances",
        href: "/get-a-golden/breeders",
        links: [
          link("/golden-retriever-breeders", "Finding a breeder"),
          link("/library/choosing-a-breeder-or-rescue", "Breeder or rescue"),
          link("/library/pennhip-and-ofa", "PennHIP and OFA"),
          link("/library/parent-health-tests", "Parent health tests"),
          link("/puppies/reading-health-clearances", "Reading clearances"),
        ],
      },
      {
        id: "rescue",
        label: "Rescue & adoption",
        href: "/get-a-golden#rescue",
        links: [
          link("/golden-retriever-rescues", "Golden rescues"),
          link("/directory", "Directory by state"),
          link("/library/adopting-a-golden-retriever", "Adopting a Golden"),
          link("/library/adopting-a-senior", "Adopting a senior"),
          link("/puppies/breeder-or-rescue", "Breeder or rescue"),
        ],
      },
      {
        id: "costs",
        label: "Costs & insurance",
        href: "/get-a-golden/costs",
        links: [
          link("/library/cost-of-owning-a-golden-retriever", "Cost of owning a Golden"),
          link("/library/pet-insurance-basics", "Pet insurance basics"),
          link("/tools/pet-insurance", "Pet insurance guide"),
          link("/tools/first-year-cost-planner", "First-year cost planner"),
          link("/library/emergency-fund", "An emergency fund"),
        ],
      },
      {
        id: "faqs",
        label: "Quick answers",
        href: "/get-a-golden#faqs",
        links: [
          link("/library/faq-puppy-age", "What age is a puppy?"),
          link("/library/faq-bathing", "How often do they need a bath?"),
        ],
      },
    ],
  },
  {
    id: "life-stages",
    label: "Life Stages",
    href: "/knowledge",
    groups: [
      {
        id: "puppy",
        label: "Puppy",
        href: "/knowledge/stage/puppy",
        links: [
          link("/puppies", "Puppy Guide, Part 1"),
          link("/puppy-guide", "Puppy Guide, Part 2"),
          link("/knowledge/healthy-growth-puppy-feeding", "Feeding a growing puppy"),
          link("/knowledge/crate-and-house-training", "Crate and house training"),
          link("/knowledge/puppy-socialization", "Socialization"),
        ],
      },
      {
        id: "adolescent",
        label: "Adolescent",
        href: "/knowledge/stage/adolescent",
        links: [
          link("/knowledge/training-the-teenage-golden", "The teenage Golden"),
          link("/knowledge/exercise-while-growing", "Exercise while growing"),
          link("/knowledge/hip-and-elbow-clearances-at-24-months", "Hip and elbow clearances"),
          link("/library/adolescent-regression", "Adolescent regression"),
        ],
      },
      {
        id: "adult",
        label: "Adult",
        href: "/knowledge/stage/adult",
        links: [
          link("/knowledge/weight-exercise-and-lean-living", "Weight and lean living"),
          link("/knowledge/eyes-and-pigmentary-uveitis", "Eyes and pigmentary uveitis"),
          link("/knowledge/cancer-awareness-in-goldens", "Cancer awareness"),
        ],
      },
      {
        id: "senior",
        label: "Senior",
        href: "/knowledge/stage/senior",
        links: [
          link("/library/senior-golden-care", "Senior Golden care"),
          link("/library/end-of-life-and-memorials", "End of life and memorials"),
          link("/knowledge/senior-comfort-and-mobility", "Comfort and mobility"),
          link("/knowledge/quality-of-life-and-saying-goodbye", "Quality of life"),
          link("/library/when-is-a-golden-a-senior", "When a Golden is a senior"),
        ],
      },
      {
        id: "lifespan",
        label: "Lifespan",
        href: "/knowledge/stage/all",
        links: [
          link("/library/golden-retriever-lifespan", "How long Goldens live"),
          link("/library/life-stages", "Puppy, adolescent, adult, senior"),
          link("/tools/golden-age-calculator", "Age calculator"),
          link("/knowledge/reading-a-health-clearance", "Reading a health clearance"),
        ],
      },
    ],
  },
  {
    id: "health",
    label: "Health & Care",
    href: "/health",
    groups: [
      {
        id: "conditions",
        label: "Conditions & symptoms",
        href: "/health/conditions",
        links: [
          link("/library/common-health-issues", "Common health issues"),
          link("/library/hemangiosarcoma", "Hemangiosarcoma"),
          link("/library/lymphoma", "Lymphoma"),
          link("/library/hip-dysplasia", "Hip dysplasia"),
          link("/library/bloat-and-gdv", "Bloat and GDV"),
        ],
      },
      {
        id: "nutrition",
        label: "Nutrition & feeding",
        href: "/health/nutrition",
        links: [
          link("/library/feeding-by-life-stage", "Feeding by life stage"),
          link("/library/grain-free-diets-and-dcm", "Grain-free diets and DCM"),
          link("/label-check", "Label check"),
          link("/tools/feeding-calculator", "Feeding calculator"),
          link("/library/how-much-to-feed-an-adult", "How much to feed an adult"),
          link("/library/raw-diets", "Raw diets"),
        ],
      },
      {
        id: "grooming",
        label: "Grooming & coat",
        href: "/health/grooming",
        links: [
          link("/library/grooming-and-shedding", "Grooming and shedding"),
          link("/library/dental-care", "Dental care"),
          link("/library/how-often-to-brush", "How often to brush"),
          link("/library/shedding-season", "Shedding season"),
          link("/library/shaving-a-golden", "Why shaving is not routine"),
        ],
      },
      {
        id: "seasonal",
        label: "Seasonal & safety",
        href: "/health#seasonal",
        links: [
          link("/library/heat-safety-in-florida", "Heat safety"),
          link("/library/tick-season", "Tick season"),
          link("/library/hot-pavement", "Hot pavement"),
          link("/library/foxtails", "Foxtails"),
          link("/library/winter-paws", "Winter paws"),
        ],
      },
    ],
  },
  {
    id: "training",
    label: "Training & Activities",
    href: "/training",
    barLabel: "Training",
    groups: [
      {
        id: "basics",
        label: "Training basics",
        href: "/training/basics",
        links: [
          link("/library/training-basics", "Training basics"),
          link("/library/recall", "Recall"),
          link("/library/loose-leash-walking", "Loose-leash walking"),
          link("/library/house-training-an-adult", "House training an adult"),
          link("/puppy-guide/basic-commands", "Basic commands"),
        ],
      },
      {
        id: "behavior",
        label: "Behavior",
        href: "/training/behavior",
        links: [
          link("/library/separation-anxiety", "Separation anxiety"),
          link("/library/jumping", "Jumping on people"),
          link("/library/resource-guarding", "Resource guarding"),
          link("/library/goldens-and-children", "Goldens and children"),
          link("/library/alone-time", "Learning to be alone"),
        ],
      },
      {
        id: "activities",
        label: "Activities & sports",
        href: "/training/activities",
        links: [
          link("/library/exercise-needs", "Exercise needs"),
          link("/library/swimming-safety", "Swimming safety"),
          link("/library/hiking", "Hiking"),
          link("/library/dock-diving", "Dock diving"),
          link("/library/canine-good-citizen", "Canine Good Citizen"),
        ],
      },
      {
        id: "travel",
        label: "Travel",
        href: "/training#travel",
        links: [
          link("/library/traveling-with-a-golden-retriever", "Traveling with a Golden"),
          link("/library/flying", "Flying"),
          link("/library/car-harnesses", "Car safety"),
          link("/library/boarding-vs-sitter", "Boarding or a sitter"),
          link("/library/pet-friendly-hotels", "Hotels that allow dogs"),
        ],
      },
    ],
  },
  gearNav(),
  {
    id: "history",
    label: "History & Heritage",
    href: "/history",
    barLabel: "History",
    hubLabel: "All history",
    groups: [
      {
        id: "origins",
        label: "Origins",
        href: "/history#origins",
        links: [
          link("/history/origins-in-the-scottish-highlands", "Origins at Guisachan"),
          link("/library/lord-tweedmouth", "Lord Tweedmouth"),
          link("/library/nous", "Nous and Belle"),
          link("/history/guisachan-gatherings", "Guisachan gatherings"),
        ],
      },
      {
        id: "clubs",
        label: "Kennel clubs & standards",
        href: "/history#clubs",
        links: [
          link("/history/recognition-in-britain", "Recognition in Britain"),
          link("/history/arrival-in-north-america", "Arrival in North America"),
          link("/history/the-golden-retriever-club-of-america", "The GRCA"),
          link("/library/akc-recognition", "When the AKC recognized the breed"),
          link("/library/national-specialty", "The national specialty"),
        ],
      },
      {
        id: "types",
        label: "Types & colors",
        href: "/history#types",
        links: [
          link("/library/english-cream-golden-retrievers", "English Cream"),
          link("/library/british-vs-american", "British and American"),
          link("/library/canadian-golden-retrievers", "Canadian Goldens"),
          link("/library/field-and-show-golden-retrievers", "Field and show"),
          link("/library/akc-color-standard", "The color standard"),
        ],
      },
      {
        id: "famous",
        label: "Famous Goldens",
        href: "/history#famous",
        links: [
          link("/history/notable-goldens-and-milestones", "Notable Goldens"),
          link("/library/liberty-the-white-house-golden", "Liberty, the White House Golden"),
          link("/library/famous-sporting-goldens", "Famous Goldens in sport"),
          link("/library/goldens-in-popular-culture", "Goldens in popular culture"),
          link("/most-followed-golden-retrievers", "Most-followed Goldens"),
        ],
      },
      {
        id: "work",
        label: "Field, show & work",
        href: "/history#work",
        links: [
          link("/library/hunting", "Hunting"),
          link("/library/hunt-tests", "Hunt tests"),
          link("/library/conformation-for-pet-owners", "Conformation shows"),
          link("/library/guide-dogs", "Guide dogs"),
          link("/library/obedience", "Obedience"),
        ],
      },
    ],
  },
  {
    id: "golden-world",
    label: "Golden World",
    href: "/explore",
    groups: [
      {
        id: "leo",
        label: "Leo’s Corner",
        href: "/leo",
        allLabel: "Watch Leo’s Instagram reels",
        links: [
          link("/tools/leo-photos", "Leo’s photos"),
        ],
      },
      {
        id: "tools",
        label: "Tools",
        href: "/tools",
        links: [
          link("/tools/growth-tracker", "Growth tracker"),
          link("/tools/feeding-calculator", "Feeding calculator"),
          link("/label-check", "Label check"),
          link("/tools/golden-age-calculator", "Age calculator"),
          link("/tools/golden-name-finder", "Name finder"),
        ],
      },
      {
        id: "games",
        label: "Games",
        href: "/games",
        links: [
          link("/games/daily-trivia", "Daily trivia"),
          link("/games/memory-match", "Memory match"),
          link("/games/fetch", "Fetch"),
        ],
      },
    ],
  },
];

export function chronicleNav(signedIn: boolean): NavSection {
  const start = "/signup";
  const yours = signedIn ? "/dashboard" : "/login";
  return {
    id: "chronicles",
    label: "Chronicles",
    href: "/registry",
    gold: true,
    groups: [
      {
        id: "registry",
        label: "The registry",
        href: "/registry",
        allLabel: null,
        links: [
          link("/registry", "Browse Chronicles"),
          ...(signedIn ? [] : [link(start, "Start a Chronicle")]),
          link(yours, "Your Chronicles"),
        ],
      },
      {
        id: "memory-book",
        label: "Memory Book",
        href: "/memory-book",
        allLabel: null,
        links: [
          link("/memory-book", "Hardcover and free PDF"),
          link("/pricing", "Pricing"),
        ],
      },
    ],
  };
}

/** Direct links shown beside the section menus: desktop bar, top of the phone menu, and search quick links. */
export const featureNavLinks: NavLink[] = [
  { href: "/care-guide", label: "Care Guide" },
  { href: "/make-gifts", label: "Make gifts" },
];

export const footerSectionLinks: NavLink[] = [
  ...primaryNav.map((section) => ({ href: section.href, label: section.label })),
  { href: "/care-guide", label: "The Golden Care Guide" },
  { href: "/make-gifts", label: "Make gifts" },
  { href: "/registry", label: "Chronicles" },
  { href: "/library", label: "All guides" },
];

export const footerCompanyLinks: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/editorial-standards", label: "Editorial standards" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
];

export const mobilePolicyLinks: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function everyNavHref(signedIn: boolean): string[] {
  const sections = [...primaryNav, chronicleNav(signedIn)];
  const hrefs = [
    ...sections.flatMap((section) => [section.href, ...section.groups.flatMap((group) => [group.href, ...group.links.map((item) => item.href)])]),
    ...footerSectionLinks.map((item) => item.href),
    ...featureNavLinks.map((item) => item.href),
    ...footerCompanyLinks.map((item) => item.href),
    "/llms.txt",
    "/llms-full.txt",
    "/library",
  ];
  return hrefs;
}
