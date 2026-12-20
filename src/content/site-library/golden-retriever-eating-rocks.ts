import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverEatingRocks: LibraryArticle = {
  slug: "golden-retriever-eating-rocks",
  title: "Golden Retriever eating rocks",
  description:
    "Why a Golden Retriever may eat rocks or dirt, the dangers of swallowing non-food items, what PetMD says about pica and its medical and behavioral causes, and how to keep your Golden safe.",
  metaTitle: "Golden Retriever Eating Rocks: Pica, Risks, and What to Do",
  metaDescription:
    "Why is my Golden Retriever eating rocks? The risks of swallowing rocks, medical and behavioral causes of pica, and how to keep your Golden safe.",
  stage: "all",
  topic: "Health",
  published: "2026-12-20",
  updated: "2026-12-20",
  related: [
    "golden-retriever-eating-grass",
    "golden-retriever-eating-poop",
    "golden-retriever-destructive-chewing",
    "drop-it-and-leave-it",
  ],
  sources: [s.petmdPica],
  faqs: [
    {
      question: "Why is my Golden Retriever eating rocks?",
      answer:
        "Eating non-food items such as rocks is called pica. PetMD says pica can result from illness, parasites, or a nutritional deficiency, but is more often due to a behavioral condition such as boredom, anxiety, or extreme hunger. Only your veterinarian can work out which applies.",
    },
    {
      question: "Is eating rocks dangerous for dogs?",
      answer:
        "Yes. PetMD says ingesting non-food items can be very dangerous and puts a dog at risk for toxicity, choking, stomach upset, or a life-threatening gastrointestinal blockage. If you see or suspect your dog ate a non-food item, contact your veterinarian.",
    },
    {
      question: "Should I make my Golden vomit after eating a rock?",
      answer:
        "Do not try home remedies. Call your veterinarian for advice, because PetMD says to contact your veterinarian if you see or suspect your dog has eaten a non-food item, and to contact an emergency veterinarian immediately if you suspect choking.",
    },
    {
      question: "How do I stop my Golden from eating rocks?",
      answer:
        "PetMD suggests first ruling out medical causes with your veterinarian. For behavioral pica, it suggests more exercise and mental stimulation, walking on a leash to monitor the dog, keeping tempting items away, and help from a veterinary behaviorist or behavior therapist. It says the best prevention is putting non-food objects out of reach.",
    },
  ],
  sections: [
    {
      heading: "Eating rocks is a form of pica",
      paragraphs: [
        "PetMD describes pica as a condition where a dog consistently eats objects that are not food, and says a dog needs to swallow the item, not just chew it, for it to count. It lists rocks, dirt, metal, plastic, cloth, garbage, paper, and feces among common non-food items.",
        "PetMD says pica is typically considered a psychological, obsessive-compulsive habit, but it can be the result of a medical condition or poor nutrition.",
      ],
    },
    {
      heading: "Why eating rocks is dangerous",
      paragraphs: [
        "PetMD says swallowing non-food items can lead to toxicity, choking, stomach upset, or a life-threatening blockage of the stomach or intestines, and can cause ulcers and irritation of the digestive tract. It says to contact your veterinarian if you see or suspect your dog ate a non-food item, and an emergency veterinarian immediately if you suspect choking.",
        "Watch for signs afterward, and tell your vet what your Golden may have swallowed and when.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea" },
        { href: "/library/collapse-emergencies", label: "Collapse and other emergencies" },
      ],
    },
    {
      heading: "Medical and behavioral causes",
      paragraphs: [
        "PetMD says pica can result from an illness, parasites, or a nutritional deficiency, but is more often due to boredom, depression, anxiety, or extreme hunger. It notes that dogs with high energy that do not get enough exercise or stimulation may eat non-food items, and that some medications that increase appetite, such as steroids, can lead to pica.",
        "PetMD says a veterinarian will do a physical exam and may recommend lab work, including blood tests, a fecal check, and a urinalysis, and X-rays to check for an obstruction. Once medical causes are ruled out, behavioral causes are considered.",
      ],
    },
    {
      heading: "Keeping your Golden safe",
      paragraphs: [
        "PetMD’s suggestions for managing pica include:",
      ],
      bullets: [
        "Treat any medical condition causing it, with your veterinarian.",
        "For behavioral pica, consider a board-certified veterinary behaviorist or behavior therapist.",
        "Increase exercise, such as longer walks or fetch, and mental stimulation with puzzles or safe chew toys.",
        "Walk on a leash to monitor the dog and prevent eating rocks, dirt, or feces.",
        "Use crate training so the dog cannot swallow things at home when alone.",
        "Put non-food objects away so the dog cannot get at them.",
      ],
      links: [
        { href: "/library/golden-retriever-bored", label: "Golden Retriever bored: how to keep a Golden entertained" },
        { href: "/library/drop-it-and-leave-it", label: "Drop it and leave it" },
        { href: "/library/golden-retriever-eating-grass", label: "Golden Retriever eating grass" },
        { href: "/library/golden-retriever-eating-poop", label: "Golden Retriever eating poop" },
      ],
    },
    {
      heading: "Supplements and calming products",
      paragraphs: [
        "PetMD mentions calming pheromone products, calming supplements, and probiotics as options some dogs may use. Treat these as options to discuss with your veterinarian, not as treatments to start on your own.",
      ],
    },
  ],
};
