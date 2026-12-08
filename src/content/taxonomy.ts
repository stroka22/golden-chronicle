/**
 * Site sections and subgroups. Menus, hubs, the A–Z index, and the link
 * check all read this list. A subgroup with `home` keeps its existing URL
 * (a stage page, the history index, the tools page). Other subgroups get
 * their own page once more than SPLIT_AT guides are published.
 */

export const SPLIT_AT = 12;

export const sectionIds = ["get-a-golden", "life-stages", "health", "training", "history", "golden-world"] as const;
export type SectionId = (typeof sectionIds)[number];

export type Subgroup = {
  id: string;
  label: string;
  description: string;
  /** Existing page that already holds this subgroup's full list. */
  home?: string;
};

export type SiteSection = {
  id: SectionId;
  label: string;
  href: string;
  kicker: string;
  description: string;
  subgroups: Subgroup[];
};

export const siteSections: SiteSection[] = [
  {
    id: "get-a-golden",
    label: "Get a Golden",
    href: "/get-a-golden",
    kicker: "Bringing one home",
    description:
      "Compare colors and types, read clearances, find a rescue or a careful breeder, and plan the cost before a dog comes home.",
    subgroups: [
      {
        id: "compare-choose",
        label: "Compare & choose",
        description: "The quiz, coat colors and types, and side-by-side comparisons.",
      },
      {
        id: "breeders",
        label: "Breeders & clearances",
        description: "What to ask a breeder, and how to read hips, elbows, eyes, hearts, and DNA.",
      },
      {
        id: "rescue",
        label: "Rescue & adoption",
        description: "Breed rescues, the state directory, and the first weeks with an adopted Golden.",
      },
      {
        id: "costs",
        label: "Costs & insurance",
        description: "What it costs to live with a Golden, and how pet insurance generally works.",
      },
      {
        id: "faqs",
        label: "Quick answers",
        description: "Short answers to the questions people ask before they commit.",
      },
    ],
  },
  {
    id: "life-stages",
    label: "Life Stages",
    href: "/knowledge",
    kicker: "By age",
    description:
      "From choosing a puppy through the senior years. Both parts of the Puppy Guide live here, with the age-based guides.",
    subgroups: [
      {
        id: "puppy",
        label: "Puppy",
        description: "Puppy Guide Part 1 (choosing and the first weeks) and Part 2 (the first year at home), plus the puppy-stage guides.",
        home: "/knowledge/stage/puppy",
      },
      {
        id: "adolescent",
        label: "Adolescent",
        description: "The teenage stretch: training, growing joints, and the screenings that wait until 24 months.",
        home: "/knowledge/stage/adolescent",
      },
      {
        id: "adult",
        label: "Adult",
        description: "The long middle: lean living, yearly eye exams, and noticing when something changes.",
        home: "/knowledge/stage/adult",
      },
      {
        id: "senior",
        label: "Senior",
        description: "Comfort, mobility, and the later years, including end-of-life planning.",
        home: "/knowledge/stage/senior",
      },
      {
        id: "lifespan",
        label: "Lifespan",
        description: "How long Goldens live, the stages of a life, and references that apply at any age.",
        home: "/knowledge/stage/all",
      },
    ],
  },
  {
    id: "health",
    label: "Health & Care",
    href: "/health",
    kicker: "Body and coat",
    description:
      "Conditions owners ask about, feeding, the double coat, and seasonal safety. General information, never a substitute for your veterinarian.",
    subgroups: [
      {
        id: "conditions",
        label: "Conditions & symptoms",
        description: "The diseases and symptoms Golden owners read about most often.",
      },
      {
        id: "nutrition",
        label: "Nutrition & feeding",
        description: "How much to feed, which diets are debated, and how to change food.",
      },
      {
        id: "grooming",
        label: "Grooming & coat",
        description: "Brushing, bathing, shedding, nails, ears, and teeth.",
      },
      {
        id: "seasonal",
        label: "Seasonal & safety",
        description: "Heat, cold, foxtails, ticks, holiday foods, and other seasonal hazards.",
      },
    ],
  },
  {
    id: "training",
    label: "Training & Activities",
    href: "/training",
    kicker: "Manners and motion",
    description: "Training basics, behavior, sports, and travel. The same guides, gathered by what you are trying to do.",
    subgroups: [
      {
        id: "basics",
        label: "Training basics",
        description: "Markers, recall, leash walking, house training, and when to hire a trainer.",
      },
      {
        id: "behavior",
        label: "Behavior",
        description: "Jumping, mouthing, guarding, separation, and living with children and other pets.",
      },
      {
        id: "activities",
        label: "Activities & sports",
        description: "Exercise, swimming, hiking, and the sports Goldens were bred to do.",
      },
      {
        id: "travel",
        label: "Travel",
        description: "Cars, planes, hotels, sitters, and crossing a state line.",
      },
    ],
  },
  {
    id: "history",
    label: "History & Heritage",
    href: "/history",
    kicker: "Where the breed began",
    description:
      "From Guisachan and Lord Tweedmouth to the kennel clubs, the color standard, and the Goldens people still talk about. Six sourced chapters, and the guides that belong with them.",
    subgroups: [
      {
        id: "origins",
        label: "Origins",
        description: "Guisachan, Lord Tweedmouth, Nous and Belle, and the litter of 1868.",
      },
      {
        id: "clubs",
        label: "Kennel clubs & standards",
        description: "Recognition in Britain and North America, the AKC, the GRCA, and the foundation.",
      },
      {
        id: "types",
        label: "Types & colors",
        description: "Cream and red, British and American, Canadian Goldens, and field and show lines.",
      },
      {
        id: "famous",
        label: "Famous Goldens",
        description: "Milestones, sport, popular culture, the White House, and the most-followed accounts.",
      },
      {
        id: "work",
        label: "Field, show & work",
        description: "The hunting dog in the standard, and the sports and jobs that grew from it. The how-to guides stay in Training.",
      },
    ],
  },
  {
    id: "golden-world",
    label: "Golden World",
    href: "/explore",
    kicker: "The wider breed",
    description: "Leo’s Corner, the calculators, and a short games room.",
    subgroups: [
      {
        id: "leo",
        label: "Leo’s Corner",
        description: "Leo, and the videos and photographs supplied for the site.",
        home: "/leo",
      },
      {
        id: "tools",
        label: "Tools",
        description: "Weight, feeding, age, names, and the other free calculators.",
        home: "/tools",
      },
      {
        id: "games",
        label: "Games",
        description: "Daily trivia, memory match, and a round of fetch. Scores stay in this browser.",
        home: "/games",
      },
    ],
  },
];

export function sectionById(id: string): SiteSection | undefined {
  return siteSections.find((section) => section.id === id);
}

export function subgroupById(sectionId: string, subgroupId: string): Subgroup | undefined {
  return sectionById(sectionId)?.subgroups.find((group) => group.id === subgroupId);
}

export type SubgroupId = string;

export const knowledgePlacement = {
  "healthy-growth-puppy-feeding": { section: "life-stages", subgroup: "puppy" },
  "crate-and-house-training": { section: "life-stages", subgroup: "puppy" },
  "puppy-socialization": { section: "life-stages", subgroup: "puppy" },
  "teething-and-mouthing": { section: "life-stages", subgroup: "puppy" },
  "training-the-teenage-golden": { section: "life-stages", subgroup: "adolescent" },
  "exercise-while-growing": { section: "life-stages", subgroup: "adolescent" },
  "hip-and-elbow-clearances-at-24-months": { section: "life-stages", subgroup: "adolescent" },
  "weight-exercise-and-lean-living": { section: "life-stages", subgroup: "adult" },
  "eyes-and-pigmentary-uveitis": { section: "life-stages", subgroup: "adult" },
  "cancer-awareness-in-goldens": { section: "life-stages", subgroup: "adult" },
  "senior-comfort-and-mobility": { section: "life-stages", subgroup: "senior" },
  "quality-of-life-and-saying-goodbye": { section: "life-stages", subgroup: "senior" },
  "reading-a-health-clearance": { section: "life-stages", subgroup: "lifespan" },
} as const;

export const startHereHrefs: Record<SectionId, string[]> = {
  "get-a-golden": [
    "/tools/is-a-golden-right-for-me",
    "/puppies",
    "/library/choosing-a-breeder-or-rescue",
    "/golden-retriever-rescues",
    "/library/cost-of-owning-a-golden-retriever",
    "/library/pet-insurance-basics",
  ],
  "life-stages": [
    "/puppies",
    "/puppy-guide",
    "/knowledge/stage/puppy",
    "/knowledge/stage/adolescent",
    "/knowledge/stage/senior",
    "/library/golden-retriever-lifespan",
  ],
  health: [
    "/library/common-health-issues",
    "/library/feeding-by-life-stage",
    "/library/grooming-and-shedding",
    "/library/heat-safety-in-florida",
    "/library/bloat-and-gdv",
    "/tools/feeding-calculator",
  ],
  training: [
    "/library/training-basics",
    "/library/recall",
    "/library/separation-anxiety",
    "/puppy-guide/basic-commands",
    "/library/exercise-needs",
    "/library/traveling-with-a-golden-retriever",
  ],
  history: [
    "/history/origins-in-the-scottish-highlands",
    "/library/lord-tweedmouth",
    "/history/the-golden-retriever-club-of-america",
    "/library/british-vs-american",
    "/history/notable-goldens-and-milestones",
    "/most-followed-golden-retrievers",
  ],
  "golden-world": ["/leo", "/tools/leo-videos", "/tools", "/games", "/tools/golden-name-finder"],
};
