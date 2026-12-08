import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const preExistingConditions: LibraryArticle = {
  slug: "pre-existing-conditions",
  title: "Pre-existing conditions",
  description:
    "How NAIC says pet insurers usually treat a problem that started before the policy, and why a Golden’s record fills up with exactly those problems.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["pet-insurance-basics", "insurance-waiting-periods", "allergies-and-itchy-skin", "adopting-a-golden-retriever"],
  sources: [s.naicPetInsurance, s.naicConsumer],
  faqs: [
    {
      question: "What is a pre-existing condition?",
      answer:
        "NAIC says most pet insurers exclude them, and describes a pre-existing condition as something that began, or showed signs, before coverage started or during a waiting period. The policy’s definition is the one that pays or does not. Read it. A “sign” can be earlier than a formal diagnosis.",
    },
    {
      question: "Are hereditary problems the same thing?",
      answer:
        "Not always, and often they are limited too. NAIC says hereditary or congenital conditions are often excluded or limited. Hip dysplasia, elbow disease, and some heart disease are the words to search in a Golden’s policy. Do not assume “accident and illness” includes them.",
    },
    {
      question: "The other ear was never treated. Is it covered?",
      answer:
        "Maybe not. The basics article flags bilateral conditions: a problem in one ear or one knee later used to exclude the other side. Ask that question in writing before you buy. Do not discover it on the second claim.",
    },
    {
      question: "We adopted a dog with a limp already in the file. Is insurance useless?",
      answer:
        "It is useless for that limp, if the policy excludes it, and it may still cover a different, later problem. Read the exclusion. Budget the known condition yourself. The emergency fund is the known limp. The policy is the unknown next thing, if the contract says so.",
    },
  ],
  sections: [
    {
      heading: "The record is the evidence",
      paragraphs: [
        "NAIC states that most pet insurers exclude pre-existing conditions. For a Golden, the basics article already names why that bites: ear infections, allergies, limps, and lumps are ordinary, and if they are in the chart, a new policy may not pay for them. The practical move is to consider insurance before the first problem is written down.",
        "“Written down” includes the rescue intake, the breeder’s vet check, and a note that the dog “scratches sometimes.” Ask for those pages before you bind a policy. The adoption-records article is the list. Hiding a symptom on an application is not a strategy this page will suggest. It is how claims are denied.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
      ],
    },
    {
      heading: "Signs, not only diagnoses",
      paragraphs: [
        "NAIC’s framing includes signs before coverage or during the waiting period, not only a disease name. A limp during the orthopedic wait can become the cruciate exclusion. An ear infection during the illness wait can become the allergy exclusion. The waiting-period article is the clock. The medical articles are why you still treat the dog. Coverage is a separate question from care.",
        "Curable and incurable are policy words. Some contracts revisit a condition if it has been symptom-free for a defined time. Some never do. Ask which one you are holding. A blog’s “curable conditions are covered later” line is not your contract.",
      ],
      links: [
        { href: "/library/insurance-waiting-periods", label: "Pet insurance waiting periods" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
      ],
    },
    {
      heading: "Buy, or pay, on purpose",
      paragraphs: [
        "If the dog is young and the chart is thin, the surprise is still ahead of you, and a policy is a bet NAIC says you should read in full. If the dog is older and the chart is thick, price the known problems as your problem and insure only what the policy will still touch. The cost article’s point stands: anyone who quotes a typical Golden premium without the policy is guessing.",
        "Wellness plans are not this article. NAIC distinguishes wellness programs from insurance. A discount card will not pay for a pre-existing mass. The emergency fund will, up to the amount you put in it.",
      ],
      links: [
        { href: "/library/emergency-fund", label: "An emergency fund" },
        { href: "/library/cost-of-owning-a-golden-retriever", label: "What it costs to live with a Golden" },
      ],
    },
  ],
};
