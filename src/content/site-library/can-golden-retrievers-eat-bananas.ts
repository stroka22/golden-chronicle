import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const canGoldenRetrieversEatBananas: LibraryArticle = {
  slug: "can-golden-retrievers-eat-bananas",
  heroImage: {
    src: "/images/articles/golden-retriever-watching-banana-slices-kitchen.webp",
    alt: "A Golden Retriever sitting in a bright kitchen watching a small plate of banana slices on the counter",
    caption: "A Golden eyeing banana slices in the kitchen.",
  },
  title: "Can Golden Retrievers eat bananas?",
  description:
    "Yes, Golden Retrievers can eat bananas in moderation. What the AKC and PetMD say about portions, natural sugar, banana peels, puppies, and easy ways to serve banana as an occasional treat.",
  metaTitle: "Can Golden Retrievers Eat Bananas? Portions and Peels",
  metaDescription:
    "Can Golden Retrievers eat bananas? Yes, in moderation. What the AKC and PetMD say about portions for large dogs, natural sugar, banana peels, and puppies.",
  stage: "all",
  topic: "Health",
  published: "2026-12-23",
  updated: "2026-12-23",
  related: [
    "treats-and-table-scraps",
    "holiday-foods",
    "best-treats-for-golden-retrievers",
    "obesity",
  ],
  sources: [s.akcBananas, s.petmdBananas, s.wsavaTreats],
  faqs: [
    {
      question: "Can Golden Retrievers eat bananas?",
      answer:
        "Yes, in moderation. The AKC says dogs can safely eat bananas in moderation, and PetMD says bananas are safe for most dogs when fed in moderation. Because bananas contain natural sugar, both say they are best as an occasional treat.",
    },
    {
      question: "How much banana can a Golden Retriever eat?",
      answer:
        "A small amount. PetMD’s serving chart lists a handful of slices, about 1/4 inch thick, for large dogs of 51 to 90 pounds, and says treats, including bananas, should make up no more than 10 percent of a dog’s daily calories. WSAVA also counts treats as part of that budget.",
    },
    {
      question: "Can dogs eat banana peels?",
      answer:
        "No. The AKC says banana peels are not toxic but are difficult to digest and could lead to stomach upset or, in some cases, an intestinal blockage. PetMD says dogs should never eat banana peels. Peel the banana before sharing it.",
    },
    {
      question: "Can Golden Retriever puppies eat bananas?",
      answer:
        "PetMD says puppies can eat bananas in moderation, introduced slowly and in smaller portions than adult dogs, and that it is best to introduce only one new food at a time. Stop and call your vet if a puppy vomits or has diarrhea after eating banana.",
    },
  ],
  sections: [
    {
      heading: "Bananas are fine as an occasional treat",
      paragraphs: [
        "The AKC says dogs can safely eat bananas in moderation, and that bananas provide potassium, vitamins, fiber, and magnesium. It also says bananas contain natural sugar, so they should be served in moderation rather than as an everyday snack.",
        "PetMD agrees that bananas can be a healthy treat for many dogs when served in moderation, and notes that too much banana can contribute to weight gain and digestive upset because of its sugar content.",
      ],
      links: [
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
      ],
    },
    {
      heading: "How much banana is reasonable for a Golden",
      paragraphs: [
        "PetMD’s serving chart gives a handful of slices, each about 1/4 inch thick, for large dogs weighing 51 to 90 pounds, which covers many adult Goldens. It says bananas should only make up a small portion of the overall diet, and that like all treats they should account for no more than 10 percent of daily calories. It adds that a whole banana is generally too much for most dogs.",
        "Our treats article covers that 10 percent budget. A Golden who gets training treats, chews, and banana in the same day can use it up quickly.",
      ],
      links: [
        { href: "/library/best-treats-for-golden-retrievers", label: "Best treats for Golden Retrievers" },
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
    {
      heading: "Skip the peel",
      paragraphs: [
        "Both sources say to remove the peel. The AKC says peels are difficult to digest, and PetMD says that because of their tough texture, banana peels can sometimes become lodged in the digestive tract and lead to a blockage, especially if a dog swallows a large piece. PetMD lists vomiting, loss of appetite, abdominal pain, lethargy, diarrhea, and constipation among signs of an intestinal blockage, and says to seek emergency veterinary care if you suspect one.",
        "Goldens are known for swallowing food quickly, so keep peels and the bunch out of reach, including in the kitchen trash.",
      ],
    },
    {
      heading: "Easy ways to serve banana",
      paragraphs: [
        "The AKC suggests a few ways to offer banana in small portions:",
      ],
      bullets: [
        "Mash a little banana into your dog’s food.",
        "Mix banana with a small amount of dog-safe peanut butter, checking that it does not contain xylitol.",
        "Put banana inside a stuffable dog toy and freeze it.",
        "Freeze a peeled banana and cut it into bite-sized pieces.",
      ],
      links: [
        { href: "/library/best-puzzle-toys-for-golden-retrievers", label: "Best puzzle toys for Golden Retrievers" },
      ],
    },
    {
      heading: "When to skip banana",
      paragraphs: [
        "PetMD says dogs that are overweight, have diabetes, or are managing other medical conditions should generally avoid bananas and other high-sugar fruits unless specifically approved by a veterinarian. If your Golden is on a prescription diet, ask your vet before adding fruit.",
        "This page is general information, not veterinary advice. Ask your veterinarian which treats suit your dog.",
      ],
      links: [
        { href: "/library/holiday-foods", label: "Holiday foods that are dangerous for dogs" },
      ],
    },
  ],
};
