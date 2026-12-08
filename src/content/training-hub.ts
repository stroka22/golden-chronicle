import { articlePath, articles, getArticle } from "@/content/library";
import { chapterPath, getChapter } from "@/content/puppy-guide";
import { getPuppyChapter, puppyChapterPath, puppyReadingMinutes } from "@/content/puppy-chapters";
import { getLibraryArticle, libraryArticles, libraryPath, libraryReadingMinutes } from "@/content/site-library";

export const trainingPath = "/training";

export const trainingTitle = "Training a Golden Retriever";

export const trainingDescription =
  "Training and behavior guides for Golden Retrievers, gathered in one place: by age, from a new puppy through an adopted adult, and by problem, including jumping, mouthing, recall, and house training.";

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
    ],
  },
  {
    id: "teenager",
    title: "Teenager",
    ages: "6–24 months",
    description:
      "From about six months to two years: the teenage stretch of training, plus recall, jumping, and mouthing once the baby teeth are gone.",
    guides: [teenage, recall, jumping, biteInhibition],
  },
  {
    id: "adult",
    title: "Adult",
    ages: "2–7 years",
    description:
      "From two to about seven years. These guides are written for every age. They are the behavior shelf for an adult Golden.",
    guides: [recall, jumping, biteInhibition, resourceGuarding, separation, children],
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
      "There is no training article written for a senior Golden yet. Accidents in a dog who was reliable, and a dog who seems grumpy when touched, are questions for a veterinarian in the senior care guide. Manners written for every age are under By problem.",
    guides: [],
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
    guides: [teethingKnowledge, teethingChapter, biteInhibition],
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
    guides: [separation],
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
    guides: [children],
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
