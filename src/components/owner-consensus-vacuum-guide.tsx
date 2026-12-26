import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import type { ConsensusGuide } from "@/data/owner-consensus-types";
import {
  vacuumFaqs,
  vacuumGuideDescription,
  vacuumGuidePath,
  vacuumGuideResearched,
  vacuumGuideResearchedLabel,
  vacuumGuideShortTitle,
  vacuumGuideSlug,
  vacuumGuideTitle,
  vacuumLibraryLinks,
  vacuumPicks,
  vacuumSources,
  vacuumThemes,
} from "@/data/owner-consensus-vacuums";

export const guide: ConsensusGuide = {
  slug: vacuumGuideSlug,
  path: vacuumGuidePath,
  heroImage: {
    src: "/images/articles/golden-retriever-on-sofa-beside-cordless-vacuum.webp",
    alt: "A Golden Retriever lounging on a sofa beside a cordless stick vacuum and clumps of shed golden fur on the rug",
    caption: "A Golden on the sofa while a cordless vacuum picks up shed fur.",
  },
  title: vacuumGuideTitle,
  shortTitle: vacuumGuideShortTitle,
  description: vacuumGuideDescription,
  kicker: "Golden Owner Consensus",
  researched: vacuumGuideResearched,
  researchedLabel: vacuumGuideResearchedLabel,
  intro: [
    "Golden hair is not ordinary pet hair. A dense double coat sheds long undercoat that wraps rollers, fills small bins in one room, and floats around the house. These four picks are the machines Golden owners keep recommending, along with what they keep complaining about.",
  ],
  picksCountWord: "four",
  methodParagraphs: [
    "This is a Golden Owner Consensus, not in-house lab testing. We did not buy or test these vacuums. Each pick synthesizes the praise, complaints, and coat-fit feedback that Golden Retriever owners repeat in public communities such as r/goldenretrievers and r/VacuumCleaners, along with manufacturer specs. Everything is in our own words, and we do not copy Amazon reviews.",
    "Owner threads are anecdotes, and owners disagree. Where discussion was thin, as with grooming vacuums, we say so on the card. We opened each Amazon product page to confirm it matches the exact model, and we show no prices or star ratings, because they change.",
  ],
  themesHeading: "What Golden owners keep saying",
  lovesHeading: "What Golden owners love",
  themes: vacuumThemes,
  picks: vacuumPicks,
  faqs: vacuumFaqs,
  sources: vacuumSources,
  libraryLinks: vacuumLibraryLinks,
  relatedGuides: ["best-vacuums", "best-brushes"],
  extraLinks: [],
};

/** The "Golden Owner Consensus" vacuum guide at /gear/best-vacuums-for-golden-retriever-hair. */
export function OwnerConsensusVacuumGuide() {
  return <OwnerConsensusGuidePage guide={guide} />;
}
