import { CareGuideCallout } from "@/components/care-guide-callout";
import { SectionHub } from "@/components/section-hub";
import { sectionById } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/metadata";

const section = sectionById("health");

export const metadata = pageMetadata({
  title: "Health & Care",
  description: section?.description ?? "Health, feeding, grooming, and seasonal care for Golden Retrievers.",
  path: "/health",
});

export default function HealthPage() {
  return <SectionHub sectionId="health" lead={<CareGuideCallout />} />;
}
