import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const importingAPuppy: LibraryArticle = {
  slug: "importing-a-puppy",
  title: "Importing a puppy",
  description:
    "Where United States dog-import rules live, and why an overseas litter still has to answer the same breeder questions.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-scams", "parent-health-tests", "akc-registration", "traveling-with-a-golden-retriever"],
  sources: [s.cdcDogImport, s.avmaTravel, s.grcaEthics],
  faqs: [
    {
      question: "Can this page list the current CDC requirements?",
      answer:
        "No. They change. Open the CDC’s dog-importation page and read the version that is live on the day you travel. A blog that reprints last year’s rule can get a dog turned away.",
    },
    {
      question: "Is a health certificate the same as an import permit?",
      answer:
        "No. The AVMA travel brochure describes a certificate of veterinary inspection for travel. Entry into a country is a government rule on top of that paper.",
    },
    {
      question: "Does an imported puppy skip the health-test questions?",
      answer:
        "No. Hips, elbows, heart, and eyes are still the questions in the GRCA code for a breeding program you would trust. A passport is not a clearance.",
    },
  ],
  sections: [
    {
      heading: "Read the government page",
      paragraphs: [
        "Rules for bringing a dog into the United States are set by the Centers for Disease Control and Prevention. This site links that page and does not copy the steps, because a copied step goes stale. Airlines add their own rules on top. The travel article already says not to print cabin dimensions from a blog.",
        "The CDC page this site uses for car safety is not the import page. Do not treat a car-travel tip as permission to fly a puppy in.",
      ],
      links: [
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling" },
        { href: "/library/international-pet-travel", label: "International pet travel" },
      ],
    },
    {
      heading: "The breeder questions do not move",
      paragraphs: [
        "An overseas litter is still a litter. Ask for the parents’ hip, elbow, heart, and eye clearances in the form that club uses, meet the puppy with the mother if you can, and read the contract before you pay. The GRCA code is the United States checklist. A foreign club may use different registries. “They do not do OFA” is not the same sentence as “they test nothing.”",
        "Registration papers, if any, follow the registry’s rules. The AKC registration article explains what a paper is and is not.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/akc-registration", label: "AKC registration" },
      ],
    },
    {
      heading: "Scams like distance",
      paragraphs: [
        "The puppy-scam article covers shipping fees, extra crates, and a puppy you never meet. Distance makes those stories easier. Pay the breeder you have verified, not a third party who appears after you have already said yes.",
        "A young puppy still needs the socialization and vaccine timing in the bringing-a-puppy-home article once they land. Import paperwork does not replace a veterinary visit in your own town.",
      ],
      links: [
        { href: "/library/puppy-scams", label: "Puppy scams" },
        { href: "/library/puppy-weeks-8-to-10", label: "The first weeks home" },
      ],
    },
  ],
};
