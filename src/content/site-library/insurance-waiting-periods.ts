import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const insuranceWaitingPeriods: LibraryArticle = {
  slug: "insurance-waiting-periods",
  title: "Pet insurance waiting periods",
  description:
    "Why the gap between enrollment and coverage is often different for accidents, illness, and cruciate tears, and why this page will not quote a number of days.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["pet-insurance-basics", "pre-existing-conditions", "cruciate-ligament", "emergency-fund"],
  sources: [s.naicPetInsurance, s.naicConsumer],
  faqs: [
    {
      question: "How long is the waiting period?",
      answer:
        "Whatever the policy says. NAIC notes that accident, illness, and orthopedic waiting periods are often different lengths. This page will not print a typical number of days, because printing one would be wrong for the next policy. Read the declarations page.",
    },
    {
      question: "Does the wait start when I submit the form or when they approve me?",
      answer:
        "Read the definition of the effective date. Assume nothing is covered the afternoon you click buy, including a limp that starts that night. The fund article is what you use during the gap.",
    },
    {
      question: "Why do people mention cruciate tears?",
      answer:
        "Because a knee injury during an orthopedic waiting period is the surprise NAIC’s consumer guidance is pointing at when it says those waits often differ. The cruciate article is the medical side. The policy is whether that month is covered. Search the contract for “orthopedic” and “cruciate,” not only “accident.”",
    },
    {
      question: "If I cancel and rebuy, do I reset the wait?",
      answer:
        "Often you restart the waits, and anything diagnosed in between can be pre-existing on the new policy. The pre-existing article is that trap. Do not cancel a policy to chase a coupon without reading both documents.",
    },
  ],
  sections: [
    {
      heading: "Three clocks, not one",
      paragraphs: [
        "The insurance basics already say it: a waiting period is the gap between enrollment and the day coverage begins, and accident, illness, and orthopedic periods are often different lengths. NAIC’s consumer guidance exists because people discover the difference at the claim. A broken tooth on day two and a hot spot on day two may not be the same clock.",
        "Ask the company to point at the sentence, not the brochure. Ask whether the orthopedic wait applies to cruciate disease, hip disease, and elbow disease by name. Hip and elbow disease are in the health articles. A cheerful “accidents are covered immediately” line may not include them.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
      ],
    },
    {
      heading: "What to do during the gap",
      paragraphs: [
        "Keep the emergency fund. Do not stage a risky hike to “get the dog tired” in a month you just learned is uncovered for knees. Ordinary care continues: vaccines, prevention, a leash. A illness that starts in the waiting period can be defined as pre-existing. That is why you do not buy the policy on the way to the clinic for a problem you have already noticed.",
        "If the dog is healthy and you are buying early, the wait is an inconvenience. If you are buying because the dog started limping last week, the wait will not help you, and the pre-existing definition may not either. Be honest on the application. A denied claim for a concealed limp is more expensive than the premium.",
      ],
      links: [
        { href: "/library/emergency-fund", label: "An emergency fund" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
      ],
    },
    {
      heading: "Renewal is another clock",
      paragraphs: [
        "NAIC warns that some companies treat a condition claimed during the term as pre-existing at renewal. A waiting period you already served does not answer that sentence. Ask whether a covered ear infection this year is still covered next year. Ask before you need the second claim.",
        "Age limits are the other surprise. Some insurers will not start a policy after a birthday. The basics article says premiums often rise as a dog ages. “We will add insurance when he is older” can be a door that is already shut. Ask.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/tools/pet-insurance", label: "Pet insurance guide" },
      ],
    },
  ],
};
