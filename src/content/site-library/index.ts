import { adoptingAGolden } from "@/content/site-library/adopting-a-golden";
import { aloneTime } from "@/content/site-library/alone-time";
import { allergiesAndItchySkin } from "@/content/site-library/allergies-and-itchy-skin";
import { biteInhibition } from "@/content/site-library/bite-inhibition";
import { bloatAndGdv } from "@/content/site-library/bloat-and-gdv";
import { choosingABreederOrRescue } from "@/content/site-library/choosing-a-breeder-or-rescue";
import { commonHealthIssues } from "@/content/site-library/common-health-issues";
import { costOfOwning } from "@/content/site-library/cost-of-owning";
import { dentalCare } from "@/content/site-library/dental-care";
import { earInfections } from "@/content/site-library/ear-infections";
import { elbowDysplasia } from "@/content/site-library/elbow-dysplasia";
import { endOfLifeAndMemorials } from "@/content/site-library/end-of-life-and-memorials";
import { englishCream } from "@/content/site-library/english-cream";
import { exerciseNeeds } from "@/content/site-library/exercise-needs";
import { feedingByLifeStage } from "@/content/site-library/feeding-by-life-stage";
import { fieldAndShow } from "@/content/site-library/field-and-show";
import { goldenVsGoldendoodle } from "@/content/site-library/golden-vs-goldendoodle";
import { goldenVsLabrador } from "@/content/site-library/golden-vs-labrador";
import { goldensAndChildren } from "@/content/site-library/goldens-and-children";
import { grainFreeDietsAndDcm } from "@/content/site-library/grain-free-diets-and-dcm";
import { groomingAndShedding } from "@/content/site-library/grooming-and-shedding";
import { heatSafetyInFlorida } from "@/content/site-library/heat-safety-in-florida";
import { hemangiosarcoma } from "@/content/site-library/hemangiosarcoma";
import { hipDysplasia } from "@/content/site-library/hip-dysplasia";
import { houseTrainingAnAdult } from "@/content/site-library/house-training-an-adult";
import { hypothyroidism } from "@/content/site-library/hypothyroidism";
import { ichthyosis } from "@/content/site-library/ichthyosis";
import { jumping } from "@/content/site-library/jumping";
import { leashGreetings } from "@/content/site-library/leash-greetings";
import { looseLeashWalking } from "@/content/site-library/loose-leash-walking";
import { lifespan } from "@/content/site-library/lifespan";
import { lymphoma } from "@/content/site-library/lymphoma";
import { pennhipAndOfa } from "@/content/site-library/pennhip-and-ofa";
import { petInsuranceBasics } from "@/content/site-library/pet-insurance-basics";
import { recall } from "@/content/site-library/recall";
import { resourceGuarding } from "@/content/site-library/resource-guarding";
import { seniorGoldenCare } from "@/content/site-library/senior-golden-care";
import { seniorTraining } from "@/content/site-library/senior-training";
import { separationAnxiety } from "@/content/site-library/separation-anxiety";
import { subvalvularAorticStenosis } from "@/content/site-library/subvalvular-aortic-stenosis";
import { swimmingSafety } from "@/content/site-library/swimming-safety";
import { trainingBasics } from "@/content/site-library/training-basics";
import { traveling } from "@/content/site-library/traveling";
import { stageLabels, topicOrder, type LibraryArticle, type LibraryTopic } from "@/content/site-library/types";
import { bodyWordCount, readingMinutesFromWords } from "@/content/reading";

export const libraryArticles: LibraryArticle[] = [
  choosingABreederOrRescue,
  adoptingAGolden,
  englishCream,
  fieldAndShow,
  goldenVsLabrador,
  goldenVsGoldendoodle,
  pennhipAndOfa,
  groomingAndShedding,
  feedingByLifeStage,
  grainFreeDietsAndDcm,
  exerciseNeeds,
  dentalCare,
  commonHealthIssues,
  hemangiosarcoma,
  lymphoma,
  hipDysplasia,
  elbowDysplasia,
  subvalvularAorticStenosis,
  hypothyroidism,
  ichthyosis,
  earInfections,
  allergiesAndItchySkin,
  bloatAndGdv,
  trainingBasics,
  separationAnxiety,
  aloneTime,
  recall,
  jumping,
  biteInhibition,
  resourceGuarding,
  goldensAndChildren,
  houseTrainingAnAdult,
  looseLeashWalking,
  leashGreetings,
  seniorTraining,
  heatSafetyInFlorida,
  swimmingSafety,
  traveling,
  seniorGoldenCare,
  lifespan,
  endOfLifeAndMemorials,
  petInsuranceBasics,
  costOfOwning,
];

export function libraryPath(slug: string) {
  return `/library/${slug}`;
}

export function getLibraryArticle(slug: string) {
  return libraryArticles.find((article) => article.slug === slug);
}

export function libraryWordCount(article: LibraryArticle) {
  const faqWords = (article.faqs ?? [])
    .flatMap((faq) => [faq.question, faq.answer])
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return bodyWordCount(article.description, article.sections) + faqWords;
}

export function libraryReadingMinutes(article: LibraryArticle) {
  return readingMinutesFromWords(libraryWordCount(article));
}

export function relatedLibraryArticles(article: LibraryArticle) {
  return article.related.flatMap((slug) => getLibraryArticle(slug) ?? []);
}

export function articlesInTopic(topic: LibraryTopic) {
  return libraryArticles.filter((article) => article.topic === topic);
}

export function libraryCard(article: LibraryArticle) {
  const stage = stageLabels[article.stage];
  return {
    href: libraryPath(article.slug),
    title: article.title,
    summary: article.description,
    meta: `${stage.label} · ${article.topic} · ${libraryReadingMinutes(article)} min read`,
  };
}

export { stageLabels, topicOrder };
