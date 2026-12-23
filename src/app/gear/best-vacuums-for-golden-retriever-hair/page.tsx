import { OwnerConsensusVacuumGuide } from "@/components/owner-consensus-vacuum-guide";
import {
  vacuumGuideDescription,
  vacuumGuidePath,
  vacuumGuideResearched,
} from "@/data/owner-consensus-vacuums";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Vacuums for Golden Retriever Hair · Golden Chronicle",
  absoluteTitle: true,
  description: vacuumGuideDescription,
  path: vacuumGuidePath,
  modifiedTime: vacuumGuideResearched,
});

export default function Page() {
  return <OwnerConsensusVacuumGuide />;
}
