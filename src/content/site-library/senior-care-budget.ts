import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const seniorCareBudget: LibraryArticle = {
  slug: "senior-care-budget",
  title: "Saving for a senior Golden",
  description:
    "What to ask about the cost of an older Golden’s year, without a savings target this site will invent.",
  stage: "senior",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["senior-golden-care", "senior-bloodwork", "emergency-fund", "pet-insurance-basics"],
  sources: [s.naicPetInsurance, s.aahaSeniorCare],
  faqs: [
    {
      question: "How much should I save for a senior Golden?",
      answer:
        "This page will not name a dollar amount. Ask your veterinarian what they want to check at this dog’s age, what those items cost at that clinic, and which problems this dog already has that will need refills. A national average ignores the dog’s mouth, joints, and insurance.",
    },
    {
      question: "Can I still buy insurance at eight or ten?",
      answer:
        "Ask the company. NAIC notes that some insurers will not start a policy after a certain birthday, and that premiums often rise with age. Pre-existing conditions are usually excluded. A new policy after the limp is in the record may not pay for the limp. The insurance article says to ask before you assume you can add it later.",
    },
    {
      question: "What belongs in the senior year besides an emergency?",
      answer:
        "The wellness visit, the bloodwork questions, dental care, and pain control if the dog is stiff. AAHA’s senior-care guidelines are why the visit gets more deliberate. They are not a price list. Ask which tests they recommend and which you can decline if a result would not change the plan.",
    },
    {
      question: "Is hospice a separate budget?",
      answer:
        "Ask when you are in that conversation, not from a webpage in advance. The hospice article is the care. Comfort medicines and extra visits have a cost. So does pretending they will be free. The emergency-fund habit is the closest this site comes to a method: money you can use on the day.",
    },
  ],
  sections: [
    {
      heading: "A list from your clinic, not a slogan",
      paragraphs: [
        "An older Golden’s year is the senior-care article plus the invoices. AAHA’s senior-care guidelines are why clinics talk about screening, pain, and function instead of “just old age.” They do not set a fee. Ask what this dog’s next two visits include, what bloodwork they want and why, and what a dental would add if the mouth needs it. Write the answers next to the weight list you are already keeping.",
        "The emergency-fund article is the sudden bill: a bleed, a bloat, a collapse. Senior care is also the slow bill. Both can be true. Saving is the habit of asking early, not a number published here.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
        { href: "/library/emergency-fund", label: "An emergency fund" },
      ],
    },
    {
      heading: "Insurance gets harder to add late",
      paragraphs: [
        "NAIC says most pet insurers exclude pre-existing conditions, that age limits exist, and that premiums often rise as a dog ages. If you already have a policy, ask what the renewal will do with a condition you claimed. If you do not, ask whether they will start a policy on a dog of this age and what they will exclude because it is already in the record. A wellness plan for exams is not that policy. The wellness-versus-insurance article is the distinction.",
        "Prescription diets and supplements are their own question on NAIC’s exclusion list. A kidney diet or a joint product the veterinarian wants is a line item. Ask before you treat it as covered.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/wellness-plans-vs-insurance", label: "Wellness plans versus insurance" },
      ],
    },
    {
      heading: "The costs people forget",
      paragraphs: [
        "Help into the car, a rug, a shorter walk, and someone to come at midday if you work. Those are not veterinary, and they are still the year. The car-and-stairs article is the body. A sitter’s visit is the sitter article. None of them has a price on this page.",
        "If the goal becomes comfort only, ask what you would pay to keep the dog easy, and what you would stop. The hospice article is that shift. Decide with the clinician who has seen the dog, not with a savings chart.",
      ],
      links: [
        { href: "/library/senior-car-and-stairs", label: "Helping a senior into the car" },
        { href: "/library/hospice-care", label: "Hospice questions" },
      ],
    },
  ],
};
