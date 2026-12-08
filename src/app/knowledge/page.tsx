import { SectionHub } from "@/components/section-hub";
import { sectionById } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/metadata";

const section = sectionById("life-stages");

export const metadata = pageMetadata({
  title: "Life Stages",
  description:
    section?.description ??
    "Plain-English guidance arranged by age, from the puppy months to the senior years. Both parts of the Puppy Guide live here.",
  path: "/knowledge",
});

export default function KnowledgePage() {
  return <SectionHub sectionId="life-stages" />;
}
