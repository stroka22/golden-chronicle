import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const adoptingASenior: LibraryArticle = {
  slug: "adopting-a-senior",
  title: "Adopting a senior Golden",
  description:
    "What an older rescue Golden can show you that a puppy cannot, and which medical unknowns you should price before you fall in love.",
  stage: "senior",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["adopting-a-golden-retriever", "senior-golden-care", "adoption-medical-records", "pre-existing-conditions"],
  sources: [s.grcaCare, s.avmaPetOwners],
  faqs: [
    {
      question: "Will a senior be calm?",
      answer:
        "Often quieter than a puppy, and not a guarantee. Ask the foster what the last two weeks actually looked like: stairs, other dogs, being alone, night waking. A foster report beats a guess from the dog’s gray face.",
    },
    {
      question: "Can I get the parents’ hip clearances?",
      answer:
        "Usually no. The parents are unknown. You can still have your veterinarian examine hips, heart, eyes, and teeth. The senior-care article is the living-with-it half. Clearances are a breeding tool. Comfort is the pet tool.",
    },
    {
      question: "Will insurance cover the limp they already noted?",
      answer:
        "Do not assume it. The pre-existing article, following NAIC, is why a condition already in the record is often excluded. Ask the rescue for the written medical history before you buy a policy, and read the policy. Love does not rewrite the exclusion.",
    },
    {
      question: "Is it sad to adopt a dog who may not have many years?",
      answer:
        "It is a shorter unknown. The foster can often tell you how the dog is today, which a puppy listing cannot tell you about year eight. The hospice and quality-of-life articles are there if you need them later. They are not a reason to refuse a sound older dog.",
    },
  ],
  sections: [
    {
      heading: "You can meet the dog you are getting",
      paragraphs: [
        "An adult or senior Golden in rescue has a personality, a size, and a list of things the foster has already watched. That is more information than a puppy color. GRCA CARE is still the place to start, for the same reason as any adoption: a real organization, an application, and records. The CARE article is the list. Age does not make a parking-lot transfer safer.",
        "Ask why the dog is here, in more specific language than “the owner’s lifestyle changed.” You may get an honest unknown. You should get the medical note they have: teeth, a limp, a heart murmur, a diet, vaccines, and whether the dog can be with cats, children, or other dogs.",
      ],
      links: [
        { href: "/library/grca-care", label: "GRCA CARE" },
        { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
      ],
    },
    {
      heading: "The body you are agreeing to maintain",
      paragraphs: [
        "Older Goldens often arrive with a mouth that needs a dentist, joints that need a plan, and a weight that is easier to see once the coat is dry. Budget the exam in the first days, not “when we get settled.” The first-year cost article is written for puppies and still applies: prevention, an emergency fund, and a clinic. The senior feeding and dental articles are the maintenance.",
        "Stairs, cars, and slick floors are the practical house questions. The senior-care guide is rugs and shorter walks. If you live up three flights with no elevator, say so in the application. A rescue that matches on that fact is doing the job.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/dental-care", label: "Dental care for a Golden Retriever" },
        { href: "/library/first-year-vet-costs", label: "First-year veterinary costs" },
      ],
    },
    {
      heading: "The first month is still a first month",
      paragraphs: [
        "A senior can be overwhelmed by a new house. The first-30-days article is the decompression: one room, a schedule, no park full of dogs on day two. House training can slip in a new place even in a previously reliable dog. The adult house-training article is that, without treating the dog as a failed puppy.",
        "Insurance, if you want it, is a before-the-exam conversation only in the sense that you should read what is already diagnosed. The pre-existing article is the limit. Buy the policy with your eyes open, or plan to pay for the known limp yourself.",
      ],
      links: [
        { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
      ],
    },
  ],
};
