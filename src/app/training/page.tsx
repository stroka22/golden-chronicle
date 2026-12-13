import { absoluteUrl, JsonLd, websiteId } from "@/components/json-ld";
import { SectionHub } from "@/components/section-hub";
import { TrainingCenter } from "@/components/training-center";
import { TrainingHub } from "@/components/training-hub";
import { trainingDescription, trainingGuides, trainingPath, trainingTitle } from "@/content/training-hub";
import { trainingDrills } from "@/content/training-center";
import { amazonPicks } from "@/data/amazon-picks";
import { amazonPicksItemList } from "@/lib/amazon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Training & Activities",
  description: trainingDescription,
  path: trainingPath,
});

function collectionLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: trainingTitle,
    description: trainingDescription,
    url: absoluteUrl(trainingPath),
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      name: "Golden Retriever training and behavior guides",
      numberOfItems: trainingGuides.length,
      itemListElement: trainingGuides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: guide.title,
        url: absoluteUrl(guide.href),
        description: guide.summary,
      })),
    },
  };
}

/** Drill Kit products as an ItemList of Thing nodes (no offers, prices, or ratings). */
function drillKitLd() {
  const asins = [...new Set(trainingDrills.flatMap((drill) => drill.kit.map((item) => item.asin)))];
  return amazonPicksItemList(
    asins.map((asin) => amazonPicks.find((pick) => pick.asin === asin)!),
    "Golden Retriever training Drill Kits",
  );
}

export default async function TrainingPage({
  searchParams,
}: {
  searchParams: Promise<{ drill?: string | string[] }>;
}) {
  const { drill } = await searchParams;
  return (
    <>
      <SectionHub
        sectionId="training"
        lead={
          <TrainingCenter key={typeof drill === "string" ? drill : ""} initialDrill={typeof drill === "string" ? drill : undefined} />
        }
      />
      <TrainingHub embedded />
      <JsonLd data={collectionLd()} />
      <JsonLd data={drillKitLd()} />
    </>
  );
}
