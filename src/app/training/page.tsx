import { absoluteUrl, JsonLd, websiteId } from "@/components/json-ld";
import { TrainingHub } from "@/components/training-hub";
import { trainingDescription, trainingGuides, trainingPath, trainingTitle } from "@/content/training-hub";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: trainingTitle,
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

export default function TrainingPage() {
  return (
    <>
      <TrainingHub />
      <JsonLd data={collectionLd()} />
    </>
  );
}
