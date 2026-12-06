import { arrivalInNorthAmerica } from "@/content/history/arrival-in-north-america";
import { guisachanGatherings } from "@/content/history/guisachan-gatherings";
import { notableGoldensAndMilestones } from "@/content/history/notable-goldens-and-milestones";
import { originsInTheScottishHighlands } from "@/content/history/origins-in-the-scottish-highlands";
import { recognitionInBritain } from "@/content/history/recognition-in-britain";
import { theGoldenRetrieverClubOfAmerica } from "@/content/history/the-golden-retriever-club-of-america";
import type { HistoryPage } from "@/content/types";

export const historyPages: HistoryPage[] = [
  originsInTheScottishHighlands,
  recognitionInBritain,
  arrivalInNorthAmerica,
  theGoldenRetrieverClubOfAmerica,
  notableGoldensAndMilestones,
  guisachanGatherings,
];

export function historyPath(slug: string) {
  return `/history/${slug}`;
}

export function getHistoryPage(slug: string): HistoryPage | undefined {
  return historyPages.find((page) => page.slug === slug);
}

export function historyCard(page: HistoryPage) {
  return {
    href: historyPath(page.slug),
    title: page.title,
    summary: page.summary,
    meta: `${page.era} · ${page.readingMinutes} min read`,
  };
}
