import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyVsAdult: LibraryArticle = {
  slug: "puppy-vs-adult",
  title: "Puppy vs adult adoption",
  description:
    "A puppy is a long unknown. An adult can arrive with a history. Neither is the easier Golden, and neither is the lesser one.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["choosing-a-breeder-or-rescue", "adopting-a-senior", "first-30-days-rescue", "puppy-weeks-8-to-10"],
  sources: [s.akcRightForYou, s.grcaEthics],
  faqs: [
    {
      question: "Is a puppy the better first dog?",
      answer:
        "Not automatically. A puppy is small for a short time and then a large, active Golden who still needs training. An adult with a known limp, a known housetraining gap, or a known fondness for a quiet house can be a clearer match. The choosing article says neither is a lesser dog. They are different commitments.",
    },
    {
      question: "Don’t I miss the bonding if I adopt an adult?",
      answer:
        "No. Bonding is what happens when you feed, walk, and train the dog you have. An adult can attach to a new person. A puppy is not a guarantee of an easier bond. The first-30-days article is the slow start that helps either dog.",
    },
    {
      question: "A puppy’s parents were health-tested. Is that enough?",
      answer:
        "Clearances on the parents reduce risk for the conditions they measure: hips, elbows, eyes, heart, and the other tests the club expects. They do not prevent ears, allergies, or cancer, and they do not train the puppy. An adult’s own veterinary record can be more informative than a pedigree of clearances you will not live with.",
    },
    {
      question: "What if the adult’s history is a blank?",
      answer:
        "Then you plan for a blank. The rescue article says to ask what they actually saw, including “we don’t know.” A blank is a reason for a veterinary exam in the first week and a short leash on freedom in the house. It is not a reason to invent a tragic backstory or to skip the dog.",
    },
  ],
  sections: [
    {
      heading: "Two different unknowns",
      paragraphs: [
        "A puppy from a careful breeder comes with parents you can meet and clearances you can read, and with a temperament that is not finished. The weeks-8-to-10 article is the start of that project: housetraining, socialization while vaccines are underway, and a body that will not stay lap-sized. The AKC’s fit-for-you guide still applies. An active, social, shedding dog is the adult you are signing up for, even if the puppy in the photo is asleep.",
        "An adult from rescue comes with a body you can see and a history that may be partial. The choosing article is blunt: a boisterous adolescent from a shelter may need the same training investment as a puppy, without the puppy’s small size. An eight-year-old with a known limp may be wonderful in a quiet house and a poor running partner. Ask why the dog is there, and ask what the exam found.",
      ],
      links: [
        { href: "/library/puppy-weeks-8-to-10", label: "A Golden puppy at 8 to 10 weeks" },
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
      ],
    },
    {
      heading: "What you can know before you decide",
      paragraphs: [
        "For a litter, GRCA’s code and the breeder-visit article are the questions: where the dogs live, which health evaluations you can see, what happens if you cannot keep the puppy. A contract that locks a surgery date is the spay article. Visit. A shipping puppy is not a visit.",
        "For an adult, the records article is the folder: vaccines, heartworm status, a chip, and any diagnosis already named. The first 30 days are a dull schedule, not a tour of every park. A senior has a separate article because age changes the questions without making the dog a project you should refuse.",
      ],
      links: [
        { href: "/library/breeder-visit-questions", label: "Questions to ask a Golden breeder" },
        { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
        { href: "/library/adopting-a-senior", label: "Adopting a senior Golden" },
      ],
    },
    {
      heading: "The week after is the real comparison",
      paragraphs: [
        "A puppy needs you often, including at night. The night-waking article is that bladder. An adult may already sleep through, and may also panic when you leave or mark a new house. The alone article and the house-training article cover those. Budget the time either way.",
        "Cost is a fair question and this page will not quote one. The first-year veterinary article is how to ask for a price before you need the number. A puppy’s series and an adult’s dental are different bills. Neither is free because the dog was “the practical choice.”",
      ],
      links: [
        { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
        { href: "/library/first-year-vet-costs", label: "First-year veterinary costs" },
        { href: "/library/night-waking", label: "Night waking in puppies" },
      ],
    },
  ],
};
