import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const obesity: LibraryArticle = {
  slug: "obesity",
  title: "Obesity as a disease",
  description:
    "How the WSAVA body-condition chart describes a lean dog versus a heavy one, and why extra weight is a medical problem in a Golden, not a personality.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["feeding-by-life-stage", "exercise-needs", "arthritis", "hip-dysplasia"],
  sources: [s.wsavaBcs, s.akcLargeBreed, s.acvsCcl],
  faqs: [
    {
      question: "What is a healthy score?",
      answer:
        "The World Small Animal Veterinary Association’s 9-point body condition chart puts ideal dogs at 4 or 5. Ribs are easy to feel, without a thick fat cover. From above there is a waist behind the ribs. From the side the abdomen tucks up. A Golden’s coat hides all three. Part the fur or trust the hands, not the silhouette in a photo.",
    },
    {
      question: "When is a dog overweight?",
      answer:
        "Scores 6 through 9 on that chart run from overweight to obese. Ribs get harder to feel, the waist fades, and at the heavy end the abdomen can distend. This page will not assign your dog a number from a description. The clinic can, with the dog on the table.",
    },
    {
      question: "Is there a Golden obesity rate I should worry about?",
      answer:
        "Not one this page will print. Extra weight is common enough in pet dogs that the chart exists, and the AKC’s large-breed care guidance links extra weight with musculoskeletal problems and other health risks. Your dog’s score is the number that changes the food. A national percentage would not.",
    },
    {
      question: "Will more walks fix it?",
      answer:
        "Movement helps, and it is not a substitute for the measured food. A sore or heavy Golden should not be jogged into a calorie deficit. Ask the veterinarian what the daily food should be, which treats count, and how fast the weight should come off. The feeding article is the life-stage version of the same rib check.",
    },
  ],
  sections: [
    {
      heading: "A score, not a vibe",
      paragraphs: [
        "Families describe Goldens as “solid,” “fluffy,” or “big-boned.” The World Small Animal Veterinary Association’s body condition score is the correction. On the 9-point dog chart, 4 and 5 are ideal. At 5, ribs are palpable without excess fat, a waist is visible from above behind the ribs, and the abdomen tucks when you look from the side. At 4 the ribs are even easier to feel and the waist is obvious. The coat makes both scores look rounder than they are. Hands under the fur are the measurement.",
        "Scores 6 through 9 are the overweight-to-obese side. Fat cover increases, ribs become difficult or impossible to feel without pressure, the waist disappears, and the heaviest dogs can show a distended abdomen and fat over the lower back and the base of the tail. You do not need to memorize every line to know that a waist you cannot find is a veterinary conversation. The feeding article already uses the rib and waist check. This page is why the check is medicine.",
      ],
      links: [
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden Retriever by life stage" },
        { href: "/library/body-condition-score", label: "Body condition score" },
        { href: "/library/can-golden-retrievers-eat-peanut-butter", label: "Can Golden Retrievers eat peanut butter?" },
        { href: "/library/weight-loss-feeding", label: "Weight-loss feeding" },
      ],
    },
    {
      heading: "Why the pounds are a disease",
      paragraphs: [
        "The AKC’s large-breed care guidance connects extra weight with musculoskeletal problems and with other health risks. The American College of Veterinary Surgeons lists obesity among the factors in cranial cruciate ligament disease, and it says owners can influence body weight. The hip article is where calories meet that disease. A heavier body is more load on a sore joint, which is the arthritis article. None of that requires a breed-specific obesity percentage. A Golden who cannot have their ribs felt is already the patient.",
        "Weight gain after spay or neuter, after a move to a quieter house, or after “just a bite” at every dinner is ordinary. It is still a change in the food, not a change in the dog’s character. Treats, chews, and the peanut butter around a pill count. So does the food another person pours because the bowl looked empty. Write the measured amount down. Weigh the dog at visits. A trend of a pound a month is how a lean two-year-old becomes a seven-year-old who cannot do the stairs.",
      ],
      links: [
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
        { href: "/library/hip-dysplasia", label: "Hip dysplasia in Golden Retrievers" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
      ],
    },
    {
      heading: "The plan is food first, then the walk the dog can do",
      paragraphs: [
        "Ask the clinic for a target and a rate. Crash diets are not a project for a growing puppy or a senior with muscle to lose. Puppies who are heavy need a large-breed growth food and a portion, not an adult “diet” bag chosen in the aisle. The feeding article is that distinction. Adults need fewer calories than the bag’s cheerful chart if the chart was written for an intact working dog and you have a pet who naps.",
        "Exercise is the second sentence. The exercise article is how much a Golden needs when they are sound. A dog who is lame, panting at the mailbox, or sore the next day does not get a longer route as the treatment. Pain control, if the veterinarian prescribes it, is for the pain. It is not permission to ignore the scale. Recheck the score. A waist that returns is the result. A supplement is not.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
  ],
};
