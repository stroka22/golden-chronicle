import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const cruciateLigament: LibraryArticle = {
  slug: "cruciate-ligament",
  title: "Cruciate ligament tears",
  description:
    "What the cranial cruciate ligament does in a dog’s knee, why ACVS says most tears are degeneration rather than one bad landing, and what a hind-leg limp needs.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["arthritis", "puppy-limping", "pain-signs", "obesity"],
  sources: [s.acvsCcl],
  faqs: [
    {
      question: "Is this the same injury as a person’s ACL?",
      answer:
        "The American College of Veterinary Surgeons says the cranial cruciate ligament is what people call the anterior cruciate ligament. It stabilizes the knee. In dogs, ACVS says a sudden tear of a healthy ligament is rare. Most ruptures follow slow degeneration.",
    },
    {
      question: "Are Goldens on the high-risk list?",
      answer:
        "ACVS names several breeds with a higher incidence, including Labrador Retrievers, and several with a lower incidence. Golden Retrievers are not on that short list. Large, active dogs still rupture the ligament. A hind limp is an exam, not a breed statistic.",
    },
    {
      question: "Will a partial tear heal with rest?",
      answer:
        "ACVS says partial tears are common and almost always progress to a full tear. Rest may be part of a plan your veterinarian writes. It is not a guarantee you can make at home while the dog keeps playing fetch.",
    },
    {
      question: "Does surgery always happen?",
      answer:
        "ACVS says the first decision is surgical versus non-surgical management, and that the better option depends on the dog’s size, age, activity, and how unstable the knee is. It also says surgery is typically the way to permanently control that instability. The procedure, if surgery is chosen, is the surgeon’s recommendation. This page does not pick a technique or a price.",
    },
  ],
  sections: [
    {
      heading: "A knee ligament that usually wears out",
      paragraphs: [
        "The American College of Veterinary Surgeons describes the cranial cruciate ligament as a main stabilizer inside the canine knee, the stifle. In people the same ligament is the ACL. It keeps the shin from sliding forward under the thigh. The meniscus, a cartilage pad in the joint, is often damaged when the ligament goes. ACVS says rupture is one of the most common reasons for hind-limb lameness and pain, and that it leads to arthritis in the knee.",
        "The cause, in most dogs, is not one heroic jump. ACVS says degeneration, obesity, poor fitness, genetics, conformation, and breed combine, and that a sudden tear of an otherwise healthy ligament is rare. Partial tears are common and almost always become complete. That is why “he’s better after the weekend” is not the end of the story.",
      ],
    },
    {
      heading: "What the limp looks like",
      paragraphs: [
        "ACVS lists trouble rising, trouble sitting, a sit that does not look square, loss of muscle on the affected leg, less bend in the knee, and pain. Some dogs toe-touch. Some stop using the leg after a worse tear. You cannot see the ligament. You can see a Golden who is suddenly careful on the stairs or who will not jump into the car. Film it. Rest the dog from fetch and from running. Call the clinic. Do not give a human anti-inflammatory.",
        "The breeds ACVS names as higher incidence include the Labrador Retriever, Rottweiler, Newfoundland, and several others. A genetic pattern has been shown in Newfoundlands and Labradors, on that page. Goldens are not in that sentence. They are still large dogs who hike and chase balls, and the other causes ACVS lists, including obesity, are household facts. The obesity article is the body-condition chart. The puppy-limping article is why a young dog’s limp is not assumed to be this injury, and why it is still seen.",
      ],
      links: [
        { href: "/library/golden-retriever-limping", label: "Golden Retriever limping" },
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "The plan belongs to someone who can feel the knee",
      paragraphs: [
        "Diagnosis is an exam, often with the dog relaxed enough for a specific manipulation, and sometimes with sedation or imaging. ACVS discusses surgery because an unstable knee stays painful and becomes arthritic. Which procedure, whether a brace is even a discussion for this dog, and what the recovery restricts are questions for a surgeon or your veterinarian. Ask about the other knee. Degeneration is often not a one-sided story, and ACVS notes the disease in those terms.",
        "After surgery or instead of it, follow the written limits. A Golden who “seems fine” on day four is not cleared for the park. Arthritis that follows a cruciate tear is the arthritis article: weight, pain control prescribed for this dog, and shorter walks. The fetch article is how repetitive twisting loads a knee you are trying to protect.",
      ],
      links: [
        { href: "/library/arthritis", label: "Arthritis in dogs" },
        { href: "/library/repetitive-fetch", label: "Fetch, shoulders, and repetition" },
        { href: "/library/best-recovery-suit-and-cone-for-golden-retrievers", label: "Best recovery suit and cone for Golden Retrievers" },
        { href: "/gear/best-orthopedic-dog-beds-for-golden-retrievers", label: "Owner Consensus: best orthopedic dog beds for Golden Retrievers" },
      ],
    },
  ],
};
