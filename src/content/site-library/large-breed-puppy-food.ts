import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const largeBreedPuppyFood: LibraryArticle = {
  slug: "large-breed-puppy-food",
  title: "Large-breed puppy food, what the label means",
  description:
    "What “growth” and “large breed” on a Golden puppy’s bag are for, and why more calcium is not a kindness while the skeleton is building.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["feeding-by-life-stage", "obesity", "hip-dysplasia", "puppy-limping"],
  sources: [s.akcLargeBreedFood, s.akcLargeBreed],
  faqs: [
    {
      question: "Is “all life stages” the same as a large-breed puppy food?",
      answer:
        "Not automatically. The AKC large-breed food guidance says a growth diet, including one labeled for large-breed growth, is the usual choice, and that an all-life-stages food is built for the higher needs of pregnancy and growth. That is not automatically the right calcium and calorie profile for a large puppy. Ask your veterinarian before you use one.",
    },
    {
      question: "Should I add calcium so the joints grow strong?",
      answer:
        "No, unless your veterinarian tells you to. The same AKC article says extra calcium, vitamin D, or a growth supplement on top of a complete diet is something to clear with a vet, especially in a rapidly growing puppy. More is not safer.",
    },
    {
      question: "Can the puppy free-feed from a full bowl?",
      answer:
        "The AKC guidance discourages a bowl that is always full for large-breed puppies, because overnutrition and very fast growth are linked with developmental orthopedic disease. Measure the meals. Three or four meals a day suit a young puppy. By about six months many families are at two. Your vet sets the schedule for this dog.",
    },
    {
      question: "When do we switch to adult food?",
      answer:
        "Not on a birthday. The feeding-by-life-stage article says many Goldens are still filling out through the second year, and the switch is a veterinary decision. Change over several days, not in one meal.",
    },
  ],
  sections: [
    {
      heading: "The words on the bag",
      paragraphs: [
        "A Golden puppy is a large-breed puppy. The American Kennel Club’s large-breed food guidance, reflecting veterinary nutrition advice, links overnutrition and excessively rapid growth with developmental orthopedic disease: joint and bone problems that include hip dysplasia and elbow dysplasia. Large-breed growth diets are typically lower in fat, calcium, phosphorus, and vitamin D than ordinary puppy diets, because more of those nutrients is not better while the skeleton is building. AKC’s chief veterinary officer has described those diets as less energy-dense and lower in calcium, specifically to reduce the risk of overfeeding.",
        "Look for a food labeled complete and balanced for growth, including growth of large-size dogs, from a company that has met AAFCO feeding-trial or formulation standards for that life stage. “Puppy” alone does not tell you the calcium story. “All life stages” does not either. This page will not name a brand. The label language and your veterinarian do the choosing.",
      ],
      links: [
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden Retriever by life stage" },
        { href: "/library/hip-dysplasia", label: "Hip dysplasia in Golden Retrievers" },
      ],
    },
    {
      heading: "How the food is used",
      paragraphs: [
        "Feed measured meals. Treats count toward the day’s calories. A training household can feed a second meal in tiny pieces without noticing. Use part of the measured food as training pay, or keep treats small and subtract them from dinner. The treats article is the 10 percent rule from WSAVA. The body-condition article is how you know the amount is right: ribs you can feel, a waist, an abdomen that tucks.",
        "Do not add a joint powder, a calcium tablet, or cottage cheese “for bones” because a forum said the breed needs it. If a veterinarian wants a supplement, they will say which one. Extra weight during growth is the obesity article’s warning in a smaller dog. A lanky puppy can still be overfed.",
      ],
      links: [
        { href: "/library/body-condition-score", label: "Body condition score" },
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
    {
      heading: "What this food will not do",
      paragraphs: [
        "It will not guarantee good hips. Screening, weight, and the exercise limits in the growing-dog guide still matter. Jogging a large-breed puppy is a separate mistake. The puppy-limping article is why a sore leg is an exam, not a reason to add calories “so he builds muscle.”",
        "If the stool is repeatedly soft after a food change, slow the switch and call the clinic. The switching article is the gradual mix. Blood, vomiting, or a dull puppy is the diarrhea article, not a new bag.",
      ],
      links: [
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/switching-dog-food", label: "Switching foods" },
      ],
    },
  ],
};
