import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const supplements: LibraryArticle = {
  slug: "supplements",
  title: "Supplements: what not to add",
  description:
    "Why a complete diet does not need a second mineral, and why WSAVA counts supplements in the treat budget.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["large-breed-puppy-food", "treats-and-table-scraps", "grain-free-diets-and-dcm", "obesity"],
  sources: [s.akcLargeBreed, s.wsavaTreats, s.wsavaNutritionFaq],
  faqs: [
    {
      question: "Should I add calcium for a Golden puppy’s bones?",
      answer:
        "No, unless your veterinarian tells you to. The AKC large-breed article says extra calcium, vitamin D, or a growth supplement on top of a complete diet is something to clear with a vet, especially in a rapidly growing puppy. More is not safer. The puppy-food article is the diet that is already balanced for growth.",
    },
    {
      question: "Do joint supplements prevent hip dysplasia?",
      answer:
        "Not as a claim this page will make. Hip screening and a lean puppy are the levers the hip article actually cites. If your veterinarian suggests a joint product for a specific dog, ask what change you should see and when to stop if you do not see it. A jar is not a clearance.",
    },
    {
      question: "Do supplements count as food?",
      answer:
        "Yes. WSAVA counts supplements, chews, and the food you hide a pill in as treats. They should stay at or under about 10 percent of the day’s calories and should not replace the meal. A flavored chew that is also a supplement can be the whole treat budget.",
    },
    {
      question: "The label says it supports immunity or prevents cancer.",
      answer:
        "That is marketing until a veterinarian who has seen your dog says otherwise. The cancer articles on this site say there is no evidence, in the GRCA pieces they cite, that hemangiosarcoma is prevented by a special diet or by the products owners are sold. Do not add a powder to outrun a breed risk.",
    },
  ],
  sections: [
    {
      heading: "Start with the food you already measured",
      paragraphs: [
        "A complete diet is the plan. The AKC’s large-breed guidance is explicit that you do not stack calcium, vitamin D, or a growth product on top of it unless the veterinarian clears it, especially while a puppy is growing fast. Extra mineral is not a stronger skeleton. The large-breed puppy food article is why “more bone” from cottage cheese or a tablet is a question, not a habit.",
        "Adults get the same caution in a different costume: a coat powder, a calming chew, an immunity bite. WSAVA’s nutrition materials count those as treats. They can unbalance the diet or add weight. Ten percent of calories is the ceiling they describe, and less is the habit they want. Ask the clinic for this dog’s number. Do not invent one from the jar.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
      ],
    },
    {
      heading: "A veterinarian can add one. A forum should not.",
      paragraphs: [
        "There are dogs who need a supplement because of a diagnosis: a diet trial, a prescribed fatty acid, a product the clinic can explain. That is a sentence in the record, with a reason and a stop date. It is not the same as a basket by the food bin “because Goldens need it.”",
        "Ask what evidence they are using and what you should notice if it helps. The arthritis article says the same thing about joint products. “More pills” is not a plan. If the ribs are hard to feel, the obesity article outranks the supplement. Weight is the intervention you can measure.",
      ],
      links: [
        { href: "/library/arthritis", label: "Arthritis in dogs" },
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/body-condition-score", label: "Body condition score" },
      ],
    },
    {
      heading: "Labels that promise the breed’s fears",
      paragraphs: [
        "Cancer, hips, anxiety, and “grain-free skin” are the promises aimed at this breed. The grain-free article is a heart question, not a coat upgrade. The why-cancer article is why a powder is not prevention. Anxiety is the separation article and a veterinarian, not a chew that says calm.",
        "If you already gave something and the dog is vomiting, weak, or drinking more, call and bring the jar. Do not add a second product to offset the first. The ingredient list is the fact the clinic needs. The slogan on the front is not.",
      ],
      links: [
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and DCM" },
        { href: "/library/excessive-drinking", label: "When a Golden drinks too much" },
      ],
    },
  ],
};
