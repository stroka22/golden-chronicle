import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const firstYearVetCosts: LibraryArticle = {
  slug: "first-year-vet-costs",
  title: "First-year veterinary costs",
  description:
    "The line items to price at a clinic near you for a new Golden, without a national average this site will not invent.",
  stage: "puppy",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["cost-of-owning-a-golden-retriever", "core-vaccines", "heartworm", "emergency-fund"],
  sources: [s.naicPetInsurance, s.aahaVaccines],
  faqs: [
    {
      question: "What does the first year usually cost?",
      answer:
        "This page will not print a dollar figure. Clinics, counties, and what the puppy already received all change the bill. Call a clinic near you and ask for the line items below. The cost-of-owning article is why a national average from a forum is not a budget.",
    },
    {
      question: "What should I ask them to price?",
      answer:
        "A new-patient exam, the rest of the core vaccine series they recommend, a fecal test, and a year of heartworm, flea, and tick prevention for a dog who will be this size. Ask what the puppy already had, so you do not pay twice. Ask the after-hours exam fee before you need it.",
    },
    {
      question: "Is spay or neuter in that list?",
      answer:
        "Ask for a quote, and do not treat it as due on a birthday. The spay article is why the timing is a veterinary decision. A rescue dog may already be altered. A puppy from a breeder may have a contract date. Price it. Do not schedule it from this page.",
    },
    {
      question: "Does insurance replace this budget?",
      answer:
        "No. NAIC describes accident and illness policies as separate from routine care. Vaccines and wellness exams are often not covered unless you bought a wellness add-on and did the arithmetic. The insurance basics are that distinction. You still need money for the ordinary year.",
    },
  ],
  sections: [
    {
      heading: "A phone call, not a national table",
      paragraphs: [
        "The cost-of-owning article already tells you to call a local clinic for the new-patient exam, the core vaccines they recommend, and a year of heartworm, flea, and tick prevention for a dog of this size. This page is that list written out so you can take it to the phone. Add a fecal test, and ask which boosters are still due after the breeder’s or rescue’s record. The core-vaccine article is what “core” means. Your veterinarian decides the protocol for your area. This page does not.",
        "Write the answers down. A quote that is “about a few hundred” is not a quote. Ask what is included in the exam and what is extra: the fecal, the heartworm test, the prevention you take home.",
      ],
      links: [
        { href: "/library/cost-of-owning-a-golden-retriever", label: "What it costs to live with a Golden" },
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
        { href: "/tools/first-year-cost-planner", label: "First-year cost planner" },
      ],
    },
    {
      heading: "The bills that are not the vaccine visit",
      paragraphs: [
        "Prevention is a year, not a sample. The heartworm and flea articles are why skipping winter is not the savings it looks like. A dental is usually not a first-year puppy procedure, and a broken tooth from the wrong chew can be. The dental article is that surprise.",
        "Training class, a crate that fits an adult, and food are not veterinary, and they are still first-year costs. The planner tool on this site is arithmetic you fill in. It is not a price we set. The purchase price of the puppy is not in this article, because it is not a veterinary line and because publishing one would pretend it is stable.",
      ],
      links: [
        { href: "/library/heartworm", label: "Heartworm disease" },
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
        { href: "/library/dental-care", label: "Dental care for a Golden Retriever" },
      ],
    },
    {
      heading: "Leave room for the visit you did not schedule",
      paragraphs: [
        "Ask the after-hours fee and the nearest emergency hospital before the first night. The emergency-fund article is why that number should not be the entire contents of your account. Diarrhea, a limp, and a swallowed sock are ordinary puppy events. The diarrhea article is which of those skip the morning.",
        "Insurance, if you want it, is a question to settle before a diagnosis is in the file. It does not pay the vaccine series by default. The waiting-period article is the gap after you enroll. Budget the known year, and budget the unknown separately.",
      ],
      links: [
        { href: "/library/emergency-fund", label: "An emergency fund" },
        { href: "/library/insurance-waiting-periods", label: "Pet insurance waiting periods" },
        { href: "/library/puppy-diarrhea", label: "Diarrhea in a new Golden puppy" },
      ],
    },
  ],
};
