import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const vonWillebrand: LibraryArticle = {
  slug: "von-willebrand",
  title: "von Willebrand disease",
  description:
    "What Merck says this clotting disorder is, why Goldens are on the breed list, and why a DNA slogan is not a diagnosis.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["common-poisons", "dna-tests", "spay-and-neuter-timing", "wellness-visit-checklist"],
  sources: [s.merckBleeding],
  faqs: [
    {
      question: "Are Golden Retrievers on Merck’s list?",
      answer:
        "Yes. Merck says von Willebrand disease is the most common inherited bleeding disorder in dogs, occurs in nearly all breeds and in mixed breeds, and is most common in a list that includes Golden Retrievers. Most common on a list is not “your dog has it.”",
    },
    {
      question: "What does a bleed look like?",
      answer:
        "Merck lists bleeding gums, nosebleeds, and blood in the urine. Some puppies bleed excessively only after an injection or surgery. Signs can look like a platelet problem. Laboratory tests are required. This page will not tell you to watch and wait through a bleed.",
    },
    {
      question: "Is rat poison the same disease?",
      answer:
        "No. Merck discusses clotting trouble after rodent poison as a separate problem, treated as an emergency. The poisons article is that call. Do not give vitamin K because a forum paired the two.",
    },
  ],
  sections: [
    {
      heading: "A factor, not a personality",
      paragraphs: [
        "The Merck Veterinary Manual’s owner page says von Willebrand disease is caused by a defective or deficient von Willebrand factor. That protein carries clotting factor VIII and helps the first step of a clot. Merck calls it the most common inherited bleeding disorder in dogs. It occurs in nearly all breeds and in mixes, and is most common in a list that includes Doberman Pinschers, German Shepherds, Golden Retrievers, and several others.",
        "Three types are described. Type 1, the most common, is a low amount of the factor and mild to moderate signs. Type 2 is also a low amount, with moderate to severe signs. Type 3 means the factor is absent and is most often discussed in Shetland Sheepdogs and Scottish Terriers. Do not assign your Golden a type from a webpage.",
      ],
    },
    {
      heading: "Tests, not a guess after a nick",
      paragraphs: [
        "Merck says signs include bleeding gums, nosebleeds, and blood in the urine, and that some puppies bleed too much only after an injection or surgery. The signs resemble platelet disorders. Laboratory tests confirm the diagnosis.",
        "Active bleeding may require a transfusion of whole blood or plasma. Merck says dogs with Type 1 may respond to desmopressin acetate. That sentence is not a dose and not permission to buy the drug. The clinic that has the test result is the one who treats.",
      ],
      links: [{ href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" }],
    },
    {
      heading: "What this is not",
      paragraphs: [
        "A DNA panel aimed at PRA or ichthyosis, which the DNA article lists from GRCA, is not this clotting test. Ask the veterinarian which assay they want before a surgery if there is a family history of bleeding or a previous bleed that was hard to stop.",
        "Poison is a different chapter of the same Merck page. If the dog may have eaten rodent bait, use the poison line. Do not start hydrogen peroxide or a home remedy.",
      ],
      links: [
        { href: "/library/dna-tests", label: "DNA tests" },
        { href: "/library/common-poisons", label: "Poisons" },
      ],
    },
  ],
};
