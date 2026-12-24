import { articlePath, articles, getArticle } from "@/content/library";
import { chapterPath, getChapter } from "@/content/puppy-guide";
import { getPuppyChapter, puppyChapterPath, puppyReadingMinutes } from "@/content/puppy-chapters";
import { getLibraryArticle, libraryArticles, libraryPath, libraryReadingMinutes } from "@/content/site-library";

export const trainingPath = "/training";

export const trainingTitle = "Training a Golden Retriever";

export const trainingDescription =
  "Training and behavior guides for Golden Retrievers, gathered in one place: by age, from a new puppy through the senior years, and by problem, including leash pulling, jumping, recall, alone time, and house training.";

export type TrainingCollection = "Library" | "Life-stage guide" | "Puppy Guide" | "Choosing guide";

export type TrainingGuide = {
  href: string;
  title: string;
  summary: string;
  minutes: number;
  collection: TrainingCollection;
  updated: string;
};

export type TrainingLink = {
  href: string;
  label: string;
  note: string;
};

export type TrainingStage = {
  id: string;
  title: string;
  ages: string;
  description: string;
  guides: TrainingGuide[];
  links?: TrainingLink[];
};

export type TrainingProblem = {
  id: string;
  title: string;
  description?: string;
  guides: TrainingGuide[];
};

function fromLibrary(slug: string): TrainingGuide {
  const article = getLibraryArticle(slug);
  if (!article) throw new Error(`Training hub is missing library article ${slug}`);
  return {
    href: libraryPath(article.slug),
    title: article.title,
    summary: article.description,
    minutes: libraryReadingMinutes(article),
    collection: "Library",
    updated: article.updated,
  };
}

function fromKnowledge(slug: string): TrainingGuide {
  const article = getArticle(slug);
  if (!article) throw new Error(`Training hub is missing life-stage guide ${slug}`);
  return {
    href: articlePath(article.slug),
    title: article.title,
    summary: article.summary,
    minutes: article.readingMinutes,
    collection: "Life-stage guide",
    updated: article.reviewed,
  };
}

function fromPuppy(slug: string): TrainingGuide {
  const chapter = getPuppyChapter(slug);
  if (!chapter) throw new Error(`Training hub is missing puppy guide chapter ${slug}`);
  return {
    href: puppyChapterPath(chapter.slug),
    title: chapter.title,
    summary: chapter.description,
    minutes: puppyReadingMinutes(chapter),
    collection: "Puppy Guide",
    updated: chapter.updated,
  };
}

function fromChoosing(slug: string): TrainingGuide {
  const chapter = getChapter(slug);
  if (!chapter) throw new Error(`Training hub is missing choosing-guide chapter ${slug}`);
  return {
    href: chapterPath(chapter.slug),
    title: chapter.title,
    summary: chapter.summary,
    minutes: chapter.readingMinutes,
    collection: "Choosing guide",
    updated: chapter.reviewed,
  };
}

const basics = fromLibrary("training-basics");
const separation = fromLibrary("separation-anxiety");
const recall = fromLibrary("recall");
const jumping = fromLibrary("jumping");
const biteInhibition = fromLibrary("bite-inhibition");
const resourceGuarding = fromLibrary("resource-guarding");
const children = fromLibrary("goldens-and-children");
const adultHouseTraining = fromLibrary("house-training-an-adult");
const adopting = fromLibrary("adopting-a-golden-retriever");
const seniorCare = fromLibrary("senior-golden-care");

const crateKnowledge = fromKnowledge("crate-and-house-training");
const socializationKnowledge = fromKnowledge("puppy-socialization");
const teethingKnowledge = fromKnowledge("teething-and-mouthing");
const teenage = fromKnowledge("training-the-teenage-golden");

const crateChapter = fromPuppy("crate-and-potty-training");
const socializationChapter = fromPuppy("socialization");
const teethingChapter = fromPuppy("teething");
const commandsChapter = fromPuppy("basic-commands");

const choosingTraining = fromChoosing("training-and-socialization");
const looseLeash = fromLibrary("loose-leash-walking");
const otherDogs = fromLibrary("leash-greetings");
const alone = fromLibrary("alone-time");
const seniorTraining = fromLibrary("senior-training");
const dropIt = fromLibrary("drop-it-and-leave-it");
const settle = fromLibrary("settle-and-place");
const adolescent = fromLibrary("adolescent-regression");
const noiseFear = fromLibrary("noise-fear");
const newBaby = fromLibrary("dog-and-new-baby");
const counterSurfing = fromLibrary("counter-surfing");
const barkingGuide = fromLibrary("barking");
const canineGoodCitizen = fromLibrary("canine-good-citizen");
const leashReactivity = fromLibrary("leash-reactivity");
const puppyClasses = fromLibrary("puppy-classes");
const forceFree = fromLibrary("force-free-training");
const whenToHire = fromLibrary("when-to-hire-a-trainer");
const markerTraining = fromLibrary("marker-training");
const trainedRetrieve = fromLibrary("trained-retrieve");
const digging = fromLibrary("digging");
const submissiveUrination = fromLibrary("submissive-urination");

export const trainingStartHere: TrainingGuide[] = [basics, crateKnowledge, socializationKnowledge];

export const trainingStages: TrainingStage[] = [
  {
    id: "puppy",
    title: "New puppy",
    ages: "Up to 6 months",
    description:
      "From the first day home to about six months: house training, early socialization, and a mouth full of new teeth.",
    guides: [
      basics,
      choosingTraining,
      crateKnowledge,
      crateChapter,
      socializationKnowledge,
      socializationChapter,
      teethingKnowledge,
      teethingChapter,
      commandsChapter,
      looseLeash,
      otherDogs,
      leashReactivity,
      puppyClasses,
      alone,
      dropIt,
      settle,
    ],
  },
  {
    id: "teenager",
    title: "Teenager",
    ages: "6–24 months",
    description:
      "From about six months to two years: the teenage stretch of training, plus recall, jumping, mouthing, and the leash.",
    guides: [teenage, adolescent, recall, jumping, biteInhibition, looseLeash, otherDogs, dropIt],
  },
  {
    id: "adult",
    title: "Adult",
    ages: "2–7 years",
    description:
      "From two to about seven years. These guides are written for every age. They are the behavior shelf for an adult Golden.",
    guides: [
      recall,
      jumping,
      biteInhibition,
      resourceGuarding,
      separation,
      children,
      newBaby,
      looseLeash,
      otherDogs,
      dropIt,
      settle,
      noiseFear,
      counterSurfing,
      barkingGuide,
      canineGoodCitizen,
    ],
  },
  {
    id: "rescue",
    title: "Adopted adult",
    ages: "A grown dog, new to the house",
    description: "For a grown Golden whose early history is a kennel, a yard, or a blank.",
    guides: [adultHouseTraining, basics, separation],
    links: [
      {
        href: adopting.href,
        label: adopting.title,
        note: adopting.summary,
      },
    ],
  },
  {
    id: "senior",
    title: "Senior",
    ages: "8+ years",
    description:
      "Short practice that still fits an older Golden, and the changes in mind or habits that belong to a veterinarian. Comfort, mobility, and daily care are in the senior care guide.",
    guides: [seniorTraining],
    links: [
      {
        href: seniorCare.href,
        label: seniorCare.title,
        note: seniorCare.summary,
      },
    ],
  },
];

export const trainingProblems: TrainingProblem[] = [
  {
    id: "jumping",
    title: "Jumping",
    guides: [jumping],
  },
  {
    id: "mouthing",
    title: "Mouthing and biting",
    description: "Teething in the puppy months, and mouthing that continues after the adult teeth are in.",
    guides: [teethingKnowledge, teethingChapter, biteInhibition, fromLibrary("golden-retriever-destructive-chewing")],
  },
  {
    id: "pulling",
    title: "Pulling on the leash",
    guides: [looseLeash],
  },
  {
    id: "other-dogs",
    title: "Other dogs on walks",
    description: "Passing other dogs without a greeting, and what to do when the leash turns a hello into barking or lunging.",
    guides: [otherDogs, leashReactivity],
  },
  {
    id: "recall",
    title: "Recall",
    description: "The recall guide, and the puppy chapter that introduces come with sit, down, leave it, and a place to settle.",
    guides: [recall, commandsChapter],
  },
  {
    id: "resource-guarding",
    title: "Resource guarding",
    guides: [resourceGuarding],
  },
  {
    id: "alone-time",
    title: "Alone time",
    description: "Short practice so a puppy can be comfortable alone, and the separation-anxiety guide for when the absence is already panic.",
    guides: [alone, separation],
  },
  {
    id: "house-training",
    title: "House training",
    description: "A puppy's crate and house training, the first-year chapter, and house training a grown rescue.",
    guides: [crateKnowledge, crateChapter, adultHouseTraining],
  },
  {
    id: "kids",
    title: "Kids and the family dog",
    guides: [children, newBaby],
  },
  {
    id: "drop-it",
    title: "Drop it and leave it",
    description: "A trade for what is already in the mouth, and a refusal for what is still on the ground.",
    guides: [dropIt],
  },
  {
    id: "settle",
    title: "Settle and an off switch",
    guides: [settle],
  },
  {
    id: "noise",
    title: "Storms and fireworks",
    description: "Fear of noise, and the holiday plan for a night when the training session is over.",
    guides: [noiseFear],
  },
  {
    id: "counters",
    title: "Stealing food",
    guides: [counterSurfing],
  },
  {
    id: "barking",
    title: "Barking",
    description: "The door bark, and the difference between a greeting and a dog who cannot stop.",
    guides: [barkingGuide],
  },
  {
    id: "cgc",
    title: "Canine Good Citizen",
    description: "The AKC’s ten-skill manners test, and what the title does not make the dog.",
    guides: [canineGoodCitizen],
  },
  {
    id: "force-free",
    title: "Force-free training",
    description: "What AVSAB means by reward-based training, and what that rules out.",
    guides: [forceFree],
  },
  {
    id: "hire-a-trainer",
    title: "When to hire a trainer",
    description: "Ordinary class versus a behavior referral after a growl, a bite, or a plan that is getting harsh.",
    guides: [whenToHire],
  },
  {
    id: "marker",
    title: "Marker training",
    description: "A click or a word that marks the moment, then a reward. Not a gadget.",
    guides: [markerTraining],
  },
  {
    id: "retrieve",
    title: "A trained retrieve",
    description: "Hold, carry, and give the object back. Not only a game of fetch.",
    guides: [trainedRetrieve],
  },
  {
    id: "digging",
    title: "Digging",
    description: "A hole is management, not a punishment you deliver an hour later.",
    guides: [digging],
  },
  {
    id: "submissive-urination",
    title: "Submissive urination",
    description: "A greeting puddle is not a forgotten housetraining lesson, and scolding makes it worse.",
    guides: [submissiveUrination],
  },
  {
    id: "zoomies",
    title: "Zoomies",
    description: "Sudden bursts of running are usually normal. Safety, and when frequent zoomies mean more exercise or stress.",
    guides: [fromLibrary("golden-retriever-zoomies")],
  },
  {
    id: "howling",
    title: "Howling",
    description: "Howling is communication. Why dogs howl, and when it points to stress, loneliness, or a health problem.",
    guides: [fromLibrary("golden-retriever-howling")],
  },
  {
    id: "tail-chasing",
    title: "Tail chasing",
    description: "When tail chasing is normal play, and when boredom, stress, or a medical problem is behind it.",
    guides: [fromLibrary("golden-retriever-chasing-tail")],
  },
  {
    id: "growling",
    title: "Growling",
    description: "A growl is a message. What different growls mean, and why a growl should never be punished.",
    guides: [fromLibrary("golden-retriever-growling")],
  },
  {
    id: "afraid-of-water",
    title: "Afraid of water",
    description: "Helping a Golden feel comfortable with baths, lakes, or pools at the dog’s own pace.",
    guides: [fromLibrary("golden-retriever-afraid-of-water")],
  },
];

function uniqueGuides(groups: TrainingGuide[][]) {
  const seen = new Set<string>();
  const list: TrainingGuide[] = [];
  for (const group of groups) {
    for (const guide of group) {
      if (seen.has(guide.href)) continue;
      seen.add(guide.href);
      list.push(guide);
    }
  }
  return list;
}

export const trainingGuides = uniqueGuides([
  trainingStartHere,
  ...trainingStages.map((stage) => stage.guides),
  ...trainingProblems.map((problem) => problem.guides),
]);

const trainingHrefs = new Set(trainingGuides.map((guide) => guide.href));

export function isTrainingHubHref(href: string) {
  return trainingHrefs.has(href);
}

const missingLibrary = libraryArticles.filter(
  (article) => article.topic === "Training" && !trainingHrefs.has(libraryPath(article.slug)),
);
if (missingLibrary.length > 0) {
  throw new Error(`Training hub is missing library articles: ${missingLibrary.map((article) => article.slug).join(", ")}`);
}

const knowledgeTrainingSlugs = [
  "crate-and-house-training",
  "puppy-socialization",
  "teething-and-mouthing",
  "training-the-teenage-golden",
] as const;
const missingKnowledge = knowledgeTrainingSlugs.filter((slug) => !articles.some((article) => article.slug === slug));
if (missingKnowledge.length > 0) {
  throw new Error(`Training hub knowledge slugs are not published: ${missingKnowledge.join(", ")}`);
}

const trainingIndexPaths = new Set(["/library", "/knowledge", "/puppy-guide", "/puppies", trainingPath]);

function trainingHrefExists(href: string) {
  if (trainingIndexPaths.has(href)) return true;
  if (href.startsWith("/library/")) return Boolean(getLibraryArticle(href.slice("/library/".length)));
  if (href.startsWith("/knowledge/")) return Boolean(getArticle(href.slice("/knowledge/".length)));
  if (href.startsWith("/puppy-guide/")) return Boolean(getPuppyChapter(href.slice("/puppy-guide/".length)));
  if (href.startsWith("/puppies/")) return Boolean(getChapter(href.slice("/puppies/".length)));
  return false;
}

const trainingPageHrefs = [
  ...trainingIndexPaths,
  ...trainingStartHere.map((guide) => guide.href),
  ...trainingStages.flatMap((stage) => [...stage.guides.map((guide) => guide.href), ...(stage.links?.map((link) => link.href) ?? [])]),
  ...trainingProblems.flatMap((problem) => problem.guides.map((guide) => guide.href)),
];

const deadTrainingLinks = [...new Set(trainingPageHrefs)].filter((href) => !trainingHrefExists(href));
if (deadTrainingLinks.length > 0) {
  throw new Error(`Training hub links do not resolve: ${deadTrainingLinks.join(", ")}`);
}

const emptyTrainingGroups = [
  ...trainingStages.filter((stage) => stage.guides.length === 0).map((stage) => `age:${stage.id}`),
  ...trainingProblems.filter((problem) => problem.guides.length === 0).map((problem) => `problem:${problem.id}`),
];
if (emptyTrainingGroups.length > 0) {
  throw new Error(`Training hub groups have no article: ${emptyTrainingGroups.join(", ")}`);
}
