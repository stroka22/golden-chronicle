import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverGagging: LibraryArticle = {
  slug: "golden-retriever-gagging",
  title: "Golden Retriever gagging",
  description:
    "Why a Golden Retriever gags or coughs and gags, how gagging differs from coughing and vomiting, common causes such as kennel cough, and when gagging needs a vet.",
  metaTitle: "Golden Retriever Gagging or Coughing and Gagging: Causes",
  metaDescription:
    "Why is my Golden Retriever gagging or coughing and gagging? How gagging differs from coughing and vomiting, common causes, and when to see a vet.",
  stage: "all",
  topic: "Health",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: [
    "golden-retriever-dry-heaving",
    "reverse-sneezing",
    "vomiting-and-diarrhea",
    "golden-retriever-drooling",
  ],
  sources: [s.petmdCoughingGagging],
  faqs: [
    {
      question: "Why is my Golden Retriever coughing and gagging?",
      answer:
        "PetMD says gagging is caused by inflammation around the larynx, and names kennel cough as a common cause, producing a harsh, goose-like cough sometimes followed by a gag. It also mentions other infections, pneumonia, and laryngeal paralysis, which it says often occurs in older Labrador Retrievers.",
    },
    {
      question: "Is gagging the same as vomiting?",
      answer:
        "No. PetMD says that when a dog gags it may open its mouth wide and make a retching sound, but unlike vomiting, nothing comes out except a small amount of mucus. With vomiting, food or stomach contents end up on the floor.",
    },
    {
      question: "Should I worry if my Golden gags once in a while?",
      answer:
        "PetMD says dogs may sometimes swallow wrong and have a bout of coughing and gagging, which is not immediately concerning. If the dog is bright, alert, breathing normally, eating and drinking as expected, and feeling fine, it says you can usually monitor for 48 to 72 hours, and gagging that lasts longer may be more significant.",
    },
    {
      question: "When should I see a vet for gagging?",
      answer:
        "PetMD says to visit the vet immediately if your dog appears worried or distressed, is having trouble breathing, or is breathing loudly or noisily.",
    },
  ],
  sections: [
    {
      heading: "Gagging, coughing, and vomiting",
      paragraphs: [
        "PetMD describes dog gagging as a loose term for the noise a dog makes usually just before or after a cough, sounding a bit like trying to vomit while also coughing. It says gagging usually happens along with a cough, and that there is no expulsion of stomach contents.",
        "Because coughing, vomiting, and gagging can be hard to tell apart, PetMD suggests taking a video to help your veterinarian see what is happening.",
      ],
      links: [
        { href: "/library/golden-retriever-dry-heaving", label: "Golden Retriever dry heaving" },
        { href: "/library/reverse-sneezing", label: "Reverse sneezing" },
      ],
    },
    {
      heading: "Common causes",
      paragraphs: [
        "PetMD says gagging is caused by inflammation around the larynx, and that a veterinary exam is often needed to sort out the cause. Causes it describes include:",
      ],
      bullets: [
        "Kennel cough, a respiratory infection that causes a harsh, goose-like cough, sometimes followed by a gag.",
        "Other infectious diseases, and pneumonia, which can sometimes cause gagging.",
        "Laryngeal paralysis, where the larynx no longer closes properly and food and fluid can reach the airway. PetMD says it often occurs in older Labrador Retrievers, often starts subtly, and worsens over time, and that very loud, harsh panting is another feature.",
        "Hard coughing for any reason, which can trigger inflammation and mucus in the back of the throat and then a gag, sometimes tinged pink from irritation.",
      ],
    },
    {
      heading: "When to call your veterinarian",
      paragraphs: [
        "PetMD says an occasional bout after swallowing wrong is not immediately concerning, and a dog that otherwise seems fine can usually be monitored for 48 to 72 hours. If gagging lasts longer, it may be more significant.",
        "Visit the vet immediately if your dog appears worried or distressed, has trouble breathing, or breathes loudly or noisily. PetMD says a complete physical exam is needed, and tests may include blood work and X-rays of the neck and lungs.",
      ],
      links: [
        { href: "/library/collapse-emergencies", label: "Collapse and other emergencies" },
      ],
    },
    {
      heading: "Treatment and prevention",
      paragraphs: [
        "PetMD says most cases of gagging are relatively straightforward to treat, and that even more significant causes such as pneumonia or laryngeal paralysis have treatments that can cure or reduce the gagging. Treatment depends on the cause and is decided by your veterinarian. It mentions switching from a collar to a harness to reduce the effects of a collapsing trachea.",
        "To help prevent coughing and gagging, PetMD suggests keeping vaccinations up to date, including Bordetella, and using food puzzles to slow down a dog that gobbles its food.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines" },
        { href: "/gear/best-harnesses", label: "Best harnesses for Golden Retrievers" },
      ],
    },
  ],
};
