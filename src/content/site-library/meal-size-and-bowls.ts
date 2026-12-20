import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const mealSizeAndBowls: LibraryArticle = {
  slug: "meal-size-and-bowls",
  title: "Meal size and raised bowls",
  description:
    "Why one huge meal is a poor default for a Golden, and why a raised bowl is a veterinary question rather than a style.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["bloat-and-gdv", "how-much-to-feed-an-adult", "feeding-a-senior", "feeding-by-life-stage"],
  sources: [s.cornellGdv, s.akcBloat],
  faqs: [
    {
      question: "Is one meal a day simpler and therefore better?",
      answer:
        "Simpler for the person, not clearly better for a large dog. Cornell lists one meal a day, or a large volume of food at once, among factors that may raise the risk of GDV. Two measured meals are the ordinary plan for an adult Golden. Ask your veterinarian before you collapse the day into one bowl.",
    },
    {
      question: "Should the bowl be raised?",
      answer:
        "Not by default. Cornell lists a raised food bowl among factors that may raise GDV risk. The senior feeding guide says a raised bowl only if a veterinarian has suggested it for that dog, for example because of posture. Comfort and bloat risk can point different ways. The clinic breaks the tie.",
    },
    {
      question: "He eats too fast. Is a slow bowl a medical device?",
      answer:
        "Cornell lists eating too quickly among factors that may raise risk. A slow-feeder bowl can help a dog who gulps. It is not a guarantee against bloat, and it is not a product this site has tested. If the dog still retches or the belly looks wrong, that is the bloat article and an emergency, not a different bowl.",
    },
    {
      question: "Should we run right after dinner?",
      answer:
        "Cornell lists exercise soon after eating among factors that may raise risk. A calm hour around the meal is a low-cost habit to discuss with your veterinarian. It is not a shield, and a perfect dinner does not make unproductive retching safe to watch.",
    },
  ],
  sections: [
    {
      heading: "The size of the meal is part of the risk conversation",
      paragraphs: [
        "The bloat article is the emergency: unproductive retching, restlessness, a swollen or painful abdomen. This page is the ordinary dinner that people rearrange without meaning to change that risk. Cornell’s list of factors that may raise GDV risk includes a large breed, a deep chest, a relative who has had it, eating too fast, one meal a day or a large volume at once, older age, a raised bowl, and exercise soon after eating. The verb is “may.” Chest shape still dominates the breed story in the AKC account. Feeding habits do not erase it. They are also not nothing.",
        "For a Golden household the usable part is modest. Two measured meals rather than one huge one. Not a hard run in the hour around dinner, if your veterinarian agrees. A slow feeder if the dog inhales the bowl. None of that is a gastropexy, and none of it is a reason to skip the emergency hospital when the signs show up.",
      ],
      links: [
        { href: "/library/golden-retriever-puppy-hiccups", label: "Golden Retriever puppy hiccups" },
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
        { href: "/library/how-much-to-feed-an-adult", label: "How much to feed an adult Golden" },
      ],
    },
    {
      heading: "Raised bowls are not a senior uniform",
      paragraphs: [
        "A raised bowl can feel kinder for an old dog who is stiff, and it can be the wrong default for a deep-chested dog because of the Cornell factor above. The senior feeding article says to use one only when a veterinarian has suggested it for this dog. If the clinic wants the bowl on the floor, put it on the floor. If they want it raised for a neck or a back they have examined, follow that height and do not keep improvising.",
        "Where the bowl sits in the kitchen matters for a different reason. A Golden will move it, splash it, and guard it if the habit has started. The resource-guarding article is a stiff body over the dish. Feed in a quiet spot, pick the bowl up when the meal is over, and do not let children reach in while the dog is eating.",
      ],
      links: [
        { href: "/library/feeding-a-senior", label: "Feeding a senior Golden" },
        { href: "/library/resource-guarding", label: "Resource guarding" },
      ],
    },
    {
      heading: "Puppies are a different schedule",
      paragraphs: [
        "A young Golden puppy is not on the adult two-meal plan. The large-breed food article, following AKC guidance, describes three or four meals a day early and often two by about six months, measured, not free-fed. Small meals are about growth and stool, not about GDV statistics this page does not have for eight-week-old puppies.",
        "Water stays available unless a veterinarian has told you otherwise for a specific medical reason. Do not ration water because you are worried about bloat. The emergency is retching and a painful belly, not a dog who drank after a walk.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
        {
          href: "/library/best-water-fountain-for-golden-retriever",
          label: "Best water fountain for a Golden Retriever",
        },
      ],
    },
  ],
};
