import { cancerAwarenessInGoldens } from "@/content/library/cancer-awareness-in-goldens";
import { crateAndHouseTraining } from "@/content/library/crate-and-house-training";
import { exerciseWhileGrowing } from "@/content/library/exercise-while-growing";
import { eyesAndPigmentaryUveitis } from "@/content/library/eyes-and-pigmentary-uveitis";
import { groomingAndShedding } from "@/content/library/grooming-and-shedding";
import { healthyGrowthPuppyFeeding } from "@/content/library/healthy-growth-puppy-feeding";
import { hipAndElbowClearancesAt24Months } from "@/content/library/hip-and-elbow-clearances-at-24-months";
import { puppySocialization } from "@/content/library/puppy-socialization";
import { qualityOfLifeAndSayingGoodbye } from "@/content/library/quality-of-life-and-saying-goodbye";
import { readingAHealthClearance } from "@/content/library/reading-a-health-clearance";
import { seniorComfortAndMobility } from "@/content/library/senior-comfort-and-mobility";
import { teethingAndMouthing } from "@/content/library/teething-and-mouthing";
import { trainingTheTeenageGolden } from "@/content/library/training-the-teenage-golden";
import { weightExerciseAndLeanLiving } from "@/content/library/weight-exercise-and-lean-living";
import type { Article, ArticleSlug, LifeStage, StageInfo } from "@/content/types";

const stageOrder: LifeStage[] = ["puppy", "adolescent", "adult", "senior", "all"];

const stageDetails: Record<LifeStage, Omit<StageInfo, "id">> = {
  puppy: {
    label: "Puppy",
    ages: "Up to 6 months",
    title: "The puppy months",
    description:
      "From the first day home to about six months: feeding for slow, steady growth, house training, early socialization, and a mouth full of new teeth.",
    milestone:
      "The puppy months pass quickly. A Chronicle keeps Gotcha Day, the first vet visit, and the first bath in one dated record, written while every detail is fresh.",
  },
  adolescent: {
    label: "Adolescent",
    ages: "6–24 months",
    title: "The adolescent Golden",
    description:
      "From about six months to two years: the teenage stretch of training, growing joints, and the hip and elbow screenings that wait until 24 months.",
    milestone:
      "Adolescence brings firsts worth keeping: the first swim, the class graduation, the first birthday. Record them in your Golden’s Chronicle as they happen.",
  },
  adult: {
    label: "Adult",
    ages: "2–7 years",
    title: "The adult years",
    description:
      "From two to about seven years: lean living, the double coat, yearly eye exams, and knowing your dog well enough to notice when something changes.",
    milestone:
      "The adult years are the long middle of the story. A Chronicle gathers the adventures, the favorite places, and the private health history of a Golden in their prime.",
  },
  senior: {
    label: "Senior",
    ages: "8+ years",
    title: "The senior years",
    description: "From about eight years on: comfort, mobility, and the gentle conversations of the later years.",
    milestone:
      "A Golden’s senior years deserve to be written down. A Chronicle keeps the quiet routines, the grey muzzle, and the stories your family tells about a long and well-loved life.",
  },
  all: {
    label: "All stages",
    ages: "Every age",
    title: "For every stage",
    description: "Reference guides that apply at any age, beginning with how to read a health clearance.",
    milestone:
      "Every Golden’s story is worth keeping, from the first day home onward. A Chronicle holds the milestones, photographs, films, and private health notes of one life.",
  },
};

export const stages: StageInfo[] = stageOrder.map((id) => ({ id, ...stageDetails[id] }));

// The shorter /knowledge/grooming-and-shedding article shared a slug with the
// Library guide. The Library page is canonical; next.config redirects the
// knowledge URL. The source file remains so old imports can be found.
void groomingAndShedding;

export const articles: Article[] = [
  healthyGrowthPuppyFeeding,
  crateAndHouseTraining,
  puppySocialization,
  teethingAndMouthing,
  trainingTheTeenageGolden,
  exerciseWhileGrowing,
  hipAndElbowClearancesAt24Months,
  weightExerciseAndLeanLiving,
  eyesAndPigmentaryUveitis,
  cancerAwarenessInGoldens,
  seniorComfortAndMobility,
  qualityOfLifeAndSayingGoodbye,
  readingAHealthClearance,
];

export function articlePath(slug: ArticleSlug) {
  return `/knowledge/${slug}`;
}

export function stagePath(stage: LifeStage) {
  return `/knowledge/stage/${stage}`;
}

export function stageFor(id: LifeStage): StageInfo {
  return { id, ...stageDetails[id] };
}

export function getStage(id: string): StageInfo | undefined {
  return stages.find((stage) => stage.id === id);
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function articlesByStage(stage: LifeStage): Article[] {
  return articles.filter((article) => article.stage === stage);
}

/** Same-stage articles first, then the article's hand-picked links from other stages. */
export function relatedArticles(article: Article, limit = 4): Article[] {
  const curated = (article.related ?? []).flatMap((slug) => getArticle(slug) ?? []);
  const seen = new Set<ArticleSlug>([article.slug]);
  const related: Article[] = [];
  for (const candidate of [...articlesByStage(article.stage), ...curated]) {
    if (seen.has(candidate.slug)) continue;
    seen.add(candidate.slug);
    related.push(candidate);
  }
  return related.slice(0, limit);
}

export function articleCard(article: Article) {
  const stage = stageFor(article.stage);
  return {
    href: articlePath(article.slug),
    title: article.title,
    summary: article.summary,
    meta: `${stage.label} · ${article.readingMinutes} min read`,
  };
}
