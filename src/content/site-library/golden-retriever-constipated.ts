import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverConstipated: LibraryArticle = {
  slug: "golden-retriever-constipated",
  title: "Golden Retriever constipated",
  description:
    "Signs that a Golden Retriever is constipated, possible causes, what PetMD says about when to call the vet, how vets diagnose and treat it, and why home remedies should be discussed with your vet.",
  metaTitle: "Golden Retriever Constipated? Signs and When to Call the Vet",
  metaDescription:
    "Is your Golden Retriever constipated? Signs, possible causes, when to call the vet, how vets treat it, and why to ask your vet before trying home remedies.",
  stage: "all",
  topic: "Health",
  published: "2026-12-20",
  updated: "2026-12-20",
  related: [
    "vomiting-and-diarrhea",
    "anal-glands",
    "golden-retriever-eating-rocks",
    "senior-golden-care",
  ],
  sources: [s.petmdConstipation],
  faqs: [
    {
      question: "How do I know if my Golden Retriever is constipated?",
      answer:
        "PetMD describes constipation as difficulty passing feces or infrequent bowel movements. It says constipated dogs still have the urge to defecate and will noticeably crouch to try, may seem uncomfortable, and may pass only small, hard pieces of feces, or none at all.",
    },
    {
      question: "When should I call the vet if my Golden is constipated?",
      answer:
        "PetMD says that if a dog has difficulty passing feces but is otherwise acting normally, it is generally okay to wait a day. It says to see a vet if the dog has not passed feces for two to three days, and sooner if there are other symptoms such as reduced appetite or vomiting.",
    },
    {
      question: "What can I give my Golden Retriever for constipation?",
      answer:
        "Ask your veterinarian first. PetMD says that for many dogs increasing water intake helps, and some dogs may need fiber such as a small amount of canned pumpkin, but treatment depends on the cause, and some causes need veterinary treatment.",
    },
    {
      question: "Can constipation be an emergency?",
      answer:
        "PetMD says constipation can be considered a medical emergency because it is extremely uncomfortable and may get worse if left untreated. A dog that is also vomiting, not eating, or very uncomfortable should be seen promptly.",
    },
  ],
  sections: [
    {
      heading: "What constipation looks like",
      paragraphs: [
        "PetMD describes dog constipation as difficulty passing feces or having infrequent bowel movements. It explains that the colon absorbs water from the feces, and the longer feces sit, the drier and harder they become. Dogs still feel the urge to go and will noticeably crouch, may be uncomfortable, and may pass only small, hard pieces, or nothing.",
        "PetMD says constipation is common, treatable, and most dogs return to normal quickly after treatment, but that owners who suspect constipation should schedule a veterinary appointment for proper diagnosis and treatment.",
      ],
    },
    {
      heading: "Possible causes",
      paragraphs: [
        "PetMD lists causes ranging from not enough fiber to serious conditions such as an intestinal blockage. Causes it names include:",
      ],
      bullets: [
        "Dietary indiscretion, such as swallowing pieces of a toy.",
        "Spinal problems, such as intervertebral disc disease.",
        "Endocrine disease, such as hypothyroidism.",
        "Megacolon, where the colon muscles become ineffective at moving stool.",
      ],
      links: [
        { href: "/library/golden-retriever-eating-rocks", label: "Golden Retriever eating rocks" },
        { href: "/library/hypothyroidism", label: "Hypothyroidism" },
        { href: "/library/anal-glands", label: "Anal glands" },
      ],
    },
    {
      heading: "When to call your veterinarian",
      paragraphs: [
        "PetMD says that if a dog is having difficulty passing feces but is otherwise acting normally, it is generally okay to wait a day to see if it resolves. If the dog has not passed feces for two to three days, it says to see a veterinarian, and if the dog also has symptoms such as reduced appetite or vomiting, to have it evaluated sooner.",
        "PetMD also says a dog passing very hard and small feces, passing feces infrequently, struggling to defecate, or not passing feces at all should be assessed by a veterinarian to find the cause.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea" },
      ],
    },
    {
      heading: "How vets find the cause",
      paragraphs: [
        "PetMD says the vet starts with a history, including when the dog last defecated, what the feces looked like, and whether it is straining, and asks about eating, drinking, and medications. Tests may include X-rays, a fecal test for parasites, an orthopedic exam to see if joint pain makes positioning hard, a rectal exam, and blood work.",
      ],
    },
    {
      heading: "Treatment and home care",
      paragraphs: [
        "PetMD says treatment depends on the underlying cause. For many dogs, increasing water consumption fixes the issue, and it mentions adding a tablespoon of unsalted chicken broth to the water to encourage drinking. Some dogs may need fiber, such as a small amount of canned pumpkin. Other treatments it lists, such as fluids, prescription diets, medications, or surgery for a blockage, are veterinary decisions.",
        "Treat home measures such as extra water, broth, pumpkin, or fiber as options to discuss with your veterinarian first, especially if your Golden is on a prescription diet or takes medication. PetMD says prevention includes adequate water, a high-quality diet, preventing the dog from eating things it should not, and regular veterinary care.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
