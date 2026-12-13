import { OwnerConsensusVacuumGuide } from "@/components/owner-consensus-vacuum-guide";
import {
  vacuumGuideDescription,
  vacuumGuidePath,
  vacuumGuideResearched,
  vacuumGuideTitle,
} from "@/data/owner-consensus-vacuums";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: vacuumGuideTitle,
  description: vacuumGuideDescription,
  path: vacuumGuidePath,
  modifiedTime: vacuumGuideResearched,
});

export default function Page() {
  return <OwnerConsensusVacuumGuide />;
}
