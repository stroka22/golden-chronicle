import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const kidneyDisease: LibraryArticle = {
  slug: "kidney-disease",
  title: "Kidney disease in older Goldens",
  description:
    "What Merck says chronic kidney disease looks like early, and why a thirst change is a call rather than a diet you start at home.",
  stage: "senior",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["excessive-drinking", "senior-bloodwork", "urinary-tract-infections", "senior-golden-care"],
  sources: [s.merckCkd, s.merckUrine],
  faqs: [
    {
      question: "What are the early signs?",
      answer:
        "Merck’s owner page says dogs often show no signs until kidney function is greatly decreased, and that the early signs are usually drinking and urinating more than usual. Later signs on that page include vomiting, tiredness, poor appetite, weight loss, dehydration, mouth sores, and diarrhea. A change in the water bowl is the reason to call, not a reason to wait for the later list.",
    },
    {
      question: "Can I tell kidney disease from a urinary infection?",
      answer:
        "Not from the laundry. Merck’s urinary page puts frequency, accidents, and sometimes blood on the infection list, and says some infected dogs look almost well. Both problems can change thirst. The clinic chooses the tests. Do not pick the kinder label.",
    },
    {
      question: "Should I switch to a kidney diet now?",
      answer:
        "No. Merck says treatment depends on the stage and any complications, and that it focuses on comfort and controlling signs. A diet change, if it belongs, is part of that plan after tests. Do not buy a kidney food, cut phosphorus, or add fish oil because a list mentioned them.",
    },
    {
      question: "Should I limit water?",
      answer:
        "No. Restricting water hides the sign and can make a sick dog worse. Leave water down. Let the dog out more often. Bring a note of what changed.",
    },
  ],
  sections: [
    {
      heading: "The quiet start",
      paragraphs: [
        "Chronic kidney disease is the disease families meet as “he is just thirsty.” Merck’s owner page is plain that signs are often absent until function is greatly decreased, and that drinking and urinating more are the early clues when clues appear. The excessive-drinking article is the same appointment from the bowl’s side. This page is the kidney name people search after the vet says the word.",
        "Later signs Merck lists — vomiting, tiredness, a poor appetite, weight loss, dehydration, mouth sores, diarrhea — are not a checklist you wait to complete. Any of them with a thirst change moves the visit up. The vomiting article is the dog who is already sick tonight.",
      ],
      links: [
        { href: "/library/excessive-drinking", label: "When a Golden drinks too much" },
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
      ],
    },
    {
      heading: "Diagnosis is not a home guess",
      paragraphs: [
        "Merck says chronic kidney disease is usually diagnosed by a physical exam, blood and urine tests, blood pressure, x-rays, and ultrasound. That is a clinic list, not a kit. The senior-bloodwork article is how to ask what each test would change. A portal flag without the veterinarian’s sentence is not a stage.",
        "Infection can sit in the same dog. The urinary article is why a culture may belong with the bloodwork. Do not start a leftover antibiotic so the sample is useless.",
      ],
      links: [
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
        { href: "/library/urinary-tract-infections", label: "Urinary tract infections" },
      ],
    },
    {
      heading: "The plan stays with the clinic",
      paragraphs: [
        "Merck says treatment depends on the stage and the complications. It can involve blood pressure, infections, a kidney-support diet, phosphorus, and medicines or supplements the veterinarian chooses. The sentence that matters for this page is the next one: treatment focuses on comfort and controlling signs. Ask what you should notice at home and what should make you call back. Do not assemble that list from a store shelf.",
        "A senior Golden who is drinking more still needs the rest of the senior visit: pain, weight, mouth, and lumps. Kidney disease does not cancel those. It explains why “he is old” is not the finding.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
      ],
    },
  ],
};
