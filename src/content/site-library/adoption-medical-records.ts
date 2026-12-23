import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const adoptionMedicalRecords: LibraryArticle = {
  slug: "adoption-medical-records",
  title: "Medical records to request at adoption",
  description:
    "The papers to ask a rescue for before you take a Golden home, and what a missing page does and does not mean.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["adopting-a-golden-retriever", "pre-existing-conditions", "core-vaccines", "heartworm"],
  sources: [s.grcaCare, s.avmaPetOwners],
  faqs: [
    {
      question: "What if the rescue has almost nothing?",
      answer:
        "Ask them to say so in writing. An honest gap is more useful than a guessed vaccine date. Your veterinarian can start a record. You should still know what was given in their care: a vaccine, a surgery, a positive test.",
    },
    {
      question: "Do I need the parents’ OFA numbers?",
      answer:
        "Only if this is a puppy from a breeder, which is the lookup article. A rescue adult usually does not have them. Do not delay a good adoption because a pedigree does not exist. Do get the dog’s own exam.",
    },
    {
      question: "Which test results matter for insurance?",
      answer:
        "Anything already diagnosed or even noted: a limp, an ear infection, a heart murmur, allergies, a mass. The pre-existing article is why those notes follow the dog. Ask for the intake exam, not only the vaccine sticker.",
    },
    {
      question: "Should the microchip be in my name before I leave?",
      answer:
        "Yes, or with a written plan for the transfer and the company that holds it. A chip registered to the rescue forever is a lost-dog problem. Write the number down in the same folder as the rabies certificate.",
    },
  ],
  sections: [
    {
      heading: "Ask before you are in the parking lot",
      paragraphs: [
        "Request the medical history the rescue actually has: vaccines and the dates, rabies certificate, fecal and deworming, heartworm test and whether prevention was started, spay or neuter date if it was done, microchip number, and any diagnosis, medication, or limp. Ask for the diet name. Ask what is still needed. The adoption fee’s fine print should say which of those the fee already paid for.",
        "GRCA CARE groups are used to this question. A group that will not send records, or that tells you the dog was “fully vetted” with no paper, is a group to slow down for. The CARE article is how to find a group that has a real process.",
      ],
      links: [
        { href: "/library/grca-care", label: "GRCA CARE" },
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
        { href: "/library/heartworm", label: "Heartworm disease" },
        { href: "/library/microchips", label: "Microchips" },
      ],
    },
    {
      heading: "What your veterinarian will want on day one",
      paragraphs: [
        "The paper, plus the dog. A vaccine sticker without a date is not a certificate. A heartworm pill “they were on” without a test is not a status. Tell your clinic what you were told and what you can prove. They will decide what to repeat. Do not repeat vaccines yourself from a feed-store shelf the same week.",
        "Behavior notes belong in the folder too: a bite, a separation panic, a child the dog cannot be around. Those are medical and management facts. The first-30-days article is how you use them. Hiding them from yourself does not make them go away.",
      ],
      links: [
        { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
    {
      heading: "The folder you keep",
      paragraphs: [
        "One place, paper or digital: the adoption contract, the records, the chip number, the clinic, the emergency hospital, and the insurance policy if you bought one. The pre-existing article is why you read the policy against this folder, not against your hopes. A limp that is in the intake exam is a fact a future claim will meet.",
        "If you later rehome the dog, these papers go with the dog. The rescue’s return policy, if you cannot keep them, should be in the same folder before you need it.",
      ],
      links: [
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden Retriever" },
      ],
    },
  ],
};
